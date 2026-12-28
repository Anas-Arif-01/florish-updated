const clientImage = (filename: string) => `/images/images/${filename}`;

export const CLIENT_IMAGES = {
  founder: clientImage('IMG-20261123-WA0017.jpg'),
  curtains: [
    clientImage('WhatsApp Image 2026-11-23 at 6.38.20 PM (1).jpeg'),
    clientImage('WhatsApp Image 2026-11-23 at 6.38.20 PM.jpeg'),
    clientImage('WhatsApp Image 2026-11-23 at 6.38.21 PM.jpeg'),
  ],
  blinds: clientImage('WhatsApp Image 2026-11-23 at 6.44.21 PM.jpeg'),
  woodenFlooring: clientImage('WhatsApp Image 2026-11-23 at 6.41.20 PM.jpeg'),
  woodFloorInterior: clientImage('WhatsApp Image 2026-11-23 at 6.37.25 PM (1).jpeg'),
  oakFlooring: [
    clientImage('WhatsApp Image 2026-11-23 at 7.05.05 PM (1).jpeg'),
    clientImage('WhatsApp Image 2026-11-23 at 7.05.05 PM.jpeg'),
  ],
  kasaiFlooring: clientImage('WhatsApp Image 2026-11-23 at 7.06.17 PM.jpeg'),
  wallMural: clientImage('WhatsApp Image 2026-11-23 at 6.57.52 PM.jpeg'),
  woodenDoor: clientImage('WhatsApp Image 2026-11-23 at 7.15.02 PM.jpeg'),
};
