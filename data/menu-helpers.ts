import { MENU_TREE, type MenuNode, type MenuRoot } from '@/data/menu-tree';
import type { Product } from '@/data/products';

/* Helpers shared by the navbar dropdown and the /catalog card pages. */

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const nodeSlug = (node: MenuNode) => node.slug ?? slugify(node.label);

/* /catalog?category=flooring&path=wooden-flooring/solid-wood-flooring */
export function nodeHref(rootId: string, pathSlugs: string[] = []) {
  if (rootId === 'all') return '/catalog';
  const base = `/catalog?category=${rootId}`;
  return pathSlugs.length ? `${base}&path=${pathSlugs.join('/')}` : base;
}

function findLegacyPath(
  node: MenuNode,
  pathSlugs: string[],
  ancestors: MenuNode[] = []
): MenuNode[] | null {
  for (const child of node.children ?? []) {
    const path = [...ancestors, child];
    if (
      child.legacyPaths?.some(
        (legacyPath) => legacyPath.join('/') === pathSlugs.join('/')
      )
    ) {
      return path;
    }

    const nestedPath = findLegacyPath(child, pathSlugs, path);
    if (nestedPath) return nestedPath;
  }

  return null;
}

function foundNodeFromPath(root: MenuRoot, path: MenuNode[]): FoundNode {
  const trail = path.map((node, index) => ({
    node,
    slugs: path.slice(0, index + 1).map(nodeSlug),
  }));

  return { root, node: path[path.length - 1] ?? root, trail };
}

export interface FoundNode {
  root: MenuRoot;
  node: MenuNode;
  /* every step below the root: the node, plus its slug path up to that step */
  trail: { node: MenuNode; slugs: string[] }[];
}

/* Walks the tree: category id + path slugs → the node, or null if not found */
export function findNode(
  rootId: string | undefined,
  pathSlugs: string[] = []
): FoundNode | null {
  const root = MENU_TREE.find((r) => r.id === rootId && r.id !== 'all');
  if (!root) return null;

  if (pathSlugs.length === 0) {
    return { root, node: root, trail: [] };
  }

  let node: MenuNode = root;
  const matchedPath: MenuNode[] = [];

  for (const slug of pathSlugs) {
    const next = node.children?.find((child) => nodeSlug(child) === slug);
    if (!next) {
      const legacyPath = findLegacyPath(root, pathSlugs);
      return legacyPath ? foundNodeFromPath(root, legacyPath) : null;
    }
    node = next;
    matchedPath.push(node);
  }

  return foundNodeFromPath(root, matchedPath);
}

/* Products that belong directly to this node (see `match` in menu-tree.ts) */
export function productsFor(node: MenuNode, products: Product[]): Product[] {
  const match = node.match;
  if (!match) return [];
  return products.filter(
    (p) =>
      (match.category === undefined || p.category === match.category) &&
      (match.subCategories?.includes(p.subCategory) === true ||
        match.titles?.includes(p.title) === true)
  );
}

/* Photo for a node's card: its own `image`, else one of its products,
   else one from anything inside it. Local photos are preferred. */
export function nodeImage(
  node: MenuNode,
  products: Product[]
): string | undefined {
  if (node.image) return node.image;

  const own = productsFor(node, products);
  const ownPick =
    own.find((p) => p.image?.startsWith('/')) ?? own.find((p) => p.image);
  if (ownPick) return ownPick.image;

  for (const child of node.children ?? []) {
    const found = nodeImage(child, products);
    if (found) return found;
  }
  return undefined;
}
