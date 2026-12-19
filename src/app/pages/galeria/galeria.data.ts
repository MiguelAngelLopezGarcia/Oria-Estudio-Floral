export interface FotoEvento {
  alt: string;
  placeholderUrl: string;
  archivoLocal: string;
}

export interface SeccionGaleria {
  id: string;
  fechaIso: string; // Para ordenar cronológicamente
  etiquetaFecha: string;
  titulo: string;
  carpeta: string;
  fotos: FotoEvento[];
}

export const SECCIONES_GALERIA: SeccionGaleria[] = [
  {
    id: 'centros-2024',
    fechaIso: '2024-01-01',
    etiquetaFecha: '2024',
    titulo: 'Centros de mesa 2024',
    carpeta: 'assets/galeria/2024-centros-de-mesa/',
    fotos: [
      {
        alt: 'Centro floral en mesa de madera',
        placeholderUrl: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=1200&q=80',
        archivoLocal: 'assets/galeria/2024-centros-de-mesa/01.jpg'
      },
      {
        alt: 'Arreglo bajo con flores secas y frescas',
        placeholderUrl: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=1200&q=80',
        archivoLocal: 'assets/galeria/2024-centros-de-mesa/02.jpg'
      }
    ]
  },
  {
    id: 'boda-maria-david-2025-06',
    fechaIso: '2025-06-01',
    etiquetaFecha: 'Junio 2025',
    titulo: 'Boda de María y David',
    carpeta: 'assets/galeria/2025-06-boda-maria-y-david/',
    fotos: [
      {
        alt: 'Ramo de novia en tonos claros',
        placeholderUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
        archivoLocal: 'assets/galeria/2025-06-boda-maria-y-david/01.jpg'
      },
      {
        alt: 'Ambientación floral de ceremonia',
        placeholderUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
        archivoLocal: 'assets/galeria/2025-06-boda-maria-y-david/02.jpg'
      }
    ]
  },
  {
    id: 'ramos-2026',
    fechaIso: '2026-01-01',
    etiquetaFecha: '2026',
    titulo: 'Ramos 2026',
    carpeta: 'assets/galeria/2026-ramos/',
    fotos: [
      {
        alt: 'Ramo silvestre envuelto en papel',
        placeholderUrl: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1200&q=80',
        archivoLocal: 'assets/galeria/2026-ramos/01.jpg'
      }
    ]
  },
  {
    id: 'convencion-mujeres-2026-09',
    fechaIso: '2026-09-01',
    etiquetaFecha: 'Septiembre 2026',
    titulo: 'Convención de Mujeres emprendedoras',
    carpeta: 'assets/galeria/2026-09-convencion-mujeres-emprendedoras/',
    fotos: [
      {
        alt: 'Composición floral para escenario y recepción',
        placeholderUrl: 'https://images.unsplash.com/photo-1487530811168-75b5e88078d4?auto=format&fit=crop&w=1200&q=80',
        archivoLocal: 'assets/galeria/2026-09-convencion-mujeres-emprendedoras/01.jpg'
      }
    ]
  }
];
