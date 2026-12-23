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
    "id": "original-5",
    "src": "/espacios/color_3.jpg",
    "thumb": "/espacios/preview/original-5-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-6",
    "src": "/espacios/logo_cube_resolve.jpeg",
    "thumb": "/espacios/preview/original-6-thumb.webp",
    "portrait": true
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
    "id": "original-9",
    "src": "/espacios/cubo_lmt_decoracion.jpg",
    "thumb": "/espacios/preview/original-9-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-10",
    "src": "/espacios/entrada.jpg",
    "thumb": "/espacios/preview/original-10-thumb.webp"
  },
  {
    "id": "original-11",
    "src": "/espacios/bar_color_.jpg",
    "thumb": "/espacios/preview/original-11-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-12",
    "src": "/espacios/recepcion.jpg",
    "thumb": "/espacios/preview/original-12-thumb.webp",
    "portrait": true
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
    "id": "original-15",
    "src": "/espacios/san.jpg",
    "thumb": "/espacios/preview/original-15-thumb.webp"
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
    "id": "original-19",
    "src": "/espacios/logo_CUbe_entrada.jpg",
    "thumb": "/espacios/preview/original-19-thumb.webp",
    "portrait": true
  },
  {
    "id": "original-20",
    "src": "/espacios/20260213_151041.jpg",
    "thumb": "/espacios/preview/original-20-thumb.webp",
    "rotation": 90,
    "portrait": true
  },
  {
    "id": "original-21",
    "src": "/espacios/20260213_151138.jpg",
    "thumb": "/espacios/preview/original-21-thumb.webp",
    "rotation": 90,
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
    "id": "original-24",
    "src": "/espacios/20260213_151148.jpg",
    "thumb": "/espacios/preview/original-24-thumb.webp",
    "rotation": 90,
    "portrait": true
  },
  {
    "id": "original-25",
    "src": "/espacios/20251231_100137.jpg",
    "thumb": "/espacios/preview/original-25-thumb.webp",
    "rotation": 90
  },
  {
    "id": "pasillo-color",
    "src": "/espacios/preview/pasillo-color-full.webp",
    "hero": "/espacios/preview/pasillo-color-hero.webp",
    "thumb": "/espacios/preview/pasillo-color-thumb.webp"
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
      "original-2",
      "original-1",
      "pasillo-color",
      "original-4",
      "original-3",
      "original-5"
    ]
  },
  {
    "id": "image",
    "es": "Imagen y color",
    "en": "Image & colour",
    "photos": [
      "original-6",
      "zona-trabajo",
      "original-7",
      "original-8",
      "original-9"
    ]
  },
  {
    "id": "meeting",
    "es": "Encuentros",
    "en": "Gathering spaces",
    "photos": [
      "lounge-amarillo",
      "original-10",
      "recepcion-lounge",
      "original-11",
      "original-12",
      "original-13"
    ]
  },
  {
    "id": "infra",
    "es": "Infraestructura",
    "en": "Infrastructure",
    "photos": [
      "original-16",
      "original-15",
      "original-14"
    ]
  },
  {
    "id": "detail",
    "es": "Detalles de Cube",
    "en": "Cube details",
    "photos": [
      "original-17",
      "original-18",
      "original-19",
      "original-20",
      "original-21",
      "original-22",
      "original-23",
      "original-24",
      "original-25"
    ]
  }
];
export const spacesById = Object.fromEntries(spaceImages.map(photo => [photo.id, photo]));
