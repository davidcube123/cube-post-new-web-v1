export interface SpaceImage { id: string; src: string; thumb: string; hero?: string; rotation?: number; portrait?: boolean }
export const spaceImages: SpaceImage[] = [
  {
    "id": "original-1",
    "src": "/espacios/Grading_1.jpg",
    "thumb": "/espacios/preview/original-1-thumb.webp"
  },
  {
    "id": "original-2",
    "src": "/espacios/1706794512070.jpg",
    "thumb": "/espacios/preview/original-2-thumb.webp"
  },
  {
    "id": "original-3",
    "src": "/espacios/monitor_sony_trinitron.jpg",
    "thumb": "/espacios/preview/original-3-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-4",
    "src": "/espacios/espacio_color_1_-_2.jpg",
    "thumb": "/espacios/preview/original-4-thumb.webp"
  },
  {
    "id": "original-7",
    "src": "/espacios/lounge_bar.jpg",
    "thumb": "/espacios/preview/original-7-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-8",
    "src": "/espacios/puerta_color_1.jpg",
    "thumb": "/espacios/preview/original-8-thumb.webp"
  },
  {
    "id": "original-13",
    "src": "/espacios/pasillo_entrada.jpg",
    "thumb": "/espacios/preview/original-13-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-14",
    "src": "/espacios/HW.jpg",
    "thumb": "/espacios/preview/original-14-thumb.webp"
  },
  {
    "id": "original-16",
    "src": "/espacios/san_2.jpg",
    "thumb": "/espacios/preview/original-16-thumb.webp"
  },
  {
    "id": "original-17",
    "src": "/espacios/color_science_revistas.jpg",
    "thumb": "/espacios/preview/original-17-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-18",
    "src": "/espacios/sala_grading_monitores.jpg",
    "thumb": "/espacios/preview/original-18-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-22",
    "src": "/espacios/20260213_150715.jpg",
    "thumb": "/espacios/preview/original-22-thumb.webp",
    "rotation": 90,
    "portrait": true
  },
  {
    "id": "original-23",
    "src": "/espacios/20260213_150815.jpg",
    "thumb": "/espacios/preview/original-23-thumb.webp",
    "rotation": 90,
    "portrait": true
  },
  {
    "id": "lounge-amarillo",
    "src": "/espacios/preview/lounge-amarillo-full.webp",
    "hero": "/espacios/preview/lounge-amarillo-hero.webp",
    "thumb": "/espacios/preview/lounge-amarillo-thumb.webp"
  },
  {
    "id": "zona-trabajo",
    "src": "/espacios/preview/zona-trabajo-full.webp",
    "hero": "/espacios/preview/zona-trabajo-hero.webp",
    "thumb": "/espacios/preview/zona-trabajo-thumb.webp"
  },
  {
    "id": "recepcion-lounge",
    "src": "/espacios/preview/recepcion-lounge-full.webp",
    "hero": "/espacios/preview/recepcion-lounge-hero.webp",
    "thumb": "/espacios/preview/recepcion-lounge-thumb.webp",
    "portrait": true
  }
];
export const spaceZones = [
  {
    "id": "colour",
    "es": "Salas de color",
    "en": "Colour rooms",
    "photos": [
      "original-1",
      "original-2",
      "original-7",
      "original-4",
      "original-3"
    ]
  },
  {
    "id": "image",
    "es": "Salas y espacios de trabajo",
    "en": "Workrooms & workspaces",
    "photos": [
      "original-22",
      "zona-trabajo",
      "original-14"
    ]
  },
  {
    "id": "meeting",
    "es": "Recepción y zonas comunes",
    "en": "Reception & common areas",
    "photos": [
      "lounge-amarillo",
      "recepcion-lounge",
      "original-23",
      "original-13"
    ]
  },
  {
    "id": "infra",
    "es": "Infraestructura",
    "en": "Infrastructure",
    "photos": [
      "original-16"
    ]
  },
  {
    "id": "detail",
    "es": "Detalles de Cube",
    "en": "Cube details",
    "photos": [
      "original-8",
      "original-18",
      "original-17"
    ]
  }
];
export const spacesById = Object.fromEntries(spaceImages.map(photo => [photo.id, photo]));
