export interface ArchivePhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface ArchiveEraGallery {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  link?: string;
  linkLabel?: string;
  photos: ArchivePhoto[];
}

export const ARCHIVE_ERA_GALLERIES: ArchiveEraGallery[] = [
  {
    id: 'era-01',
    badge: 'ERA 01',
    title: 'ERA 01 — UNIVERSITY101 & EARLY ARCHIVES',
    subtitle: 'University101, Top One, Seniority & Early Visuals',
    link: '/watch',
    linkLabel: 'WATCH ERA 01 VISUALS →',
    photos: [
      { id: 'era01-01', src: '/images/archive/era-01/era01-01.png', alt: 'University101 & Early Archive — Frame 01', caption: 'UNIVERSITY101 // ARCHIVE FRAME 01' },
      { id: 'era01-02', src: '/images/archive/era-01/era01-02.png', alt: 'University101 & Early Archive — Frame 02', caption: 'UNIVERSITY101 // ARCHIVE FRAME 02' },
      { id: 'era01-03', src: '/images/archive/era-01/era01-03.png', alt: 'University101 & Early Archive — Frame 03', caption: 'TOP ONE // EARLY VISUAL 03' },
      { id: 'era01-04', src: '/images/archive/era-01/era01-04.png', alt: 'University101 & Early Archive — Frame 04', caption: 'SENIORITY // ARCHIVE FRAME 04' },
      { id: 'era01-05', src: '/images/archive/era-01/era01-05.png', alt: 'University101 & Early Archive — Frame 05', caption: 'EARLY VISUALS // ARCHIVE FRAME 05' },
      { id: 'era01-06', src: '/images/archive/era-01/era01-06.png', alt: 'University101 & Early Archive — Frame 06', caption: 'EARLY VISUALS // ARCHIVE FRAME 06' },
    ],
  },
  {
    id: 'era-02',
    badge: 'ERA 02',
    title: 'ERA 02 — SELF SABOTAGE (2026)',
    subtitle: 'Clinical Abyssal Noir & Psychological Thriller Visual Archive',
    link: '/self-sabotage',
    linkLabel: 'ENTER SELF SABOTAGE →',
    photos: [
      { id: 'era02-01', src: '/images/archive/era-02/era02-01.png', alt: 'Self Sabotage Visual Archive 01', caption: 'SELF SABOTAGE // VISUAL DOSSIER 01' },
      { id: 'era02-02', src: '/images/archive/era-02/era02-02.png', alt: 'Self Sabotage Visual Archive 02', caption: 'SELF SABOTAGE // VISUAL DOSSIER 02' },
      { id: 'era02-03', src: '/images/archive/era-02/era02-03.png', alt: 'Self Sabotage Visual Archive 03', caption: 'SELF SABOTAGE // VISUAL DOSSIER 03' },
      { id: 'era02-04', src: '/images/archive/era-02/era02-04.png', alt: 'Moody Teal-Toned Car Interior Portrait', caption: 'THE CAR HIT // INTERIOR PORTRAIT STUDY' },
      { id: 'era02-05', src: '/images/archive/era-02/era02-05.png', alt: 'Teal Nightfall — Man and Cat on Turf', caption: 'TEAL NIGHTFALL // FIELD STUDY' },
      { id: 'era02-06', src: '/images/archive/era-02/era02-06.png', alt: 'Teal-Toned Night Car Selfie', caption: 'NIGHT CAR // NOIR CONTACT FRAME' },
      { id: 'era02-07', src: '/images/archive/era-02/era02-07.png', alt: 'Self Sabotage Visual Archive 07', caption: 'CLINICAL STUDY // CONTACT SHEET 07' },
      { id: 'era02-08', src: '/images/archive/era-02/era02-08.png', alt: 'Self Sabotage Visual Archive 08', caption: 'CLINICAL STUDY // CONTACT SHEET 08' },
      { id: 'era02-09', src: '/images/archive/era-02/era02-09.png', alt: 'Self Sabotage Visual Archive 09', caption: 'ABYSSAL FRAME // HIGH RES 09' },
      { id: 'era02-10', src: '/images/archive/era-02/era02-10.png', alt: 'Self Sabotage Visual Archive 10', caption: 'ABYSSAL FRAME // HIGH RES 10' },
    ],
  },
];
