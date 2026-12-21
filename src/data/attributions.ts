export type PhotoAttribution = {
  /** Local file under /public/images/landmarks. */
  src: string;
  width: number;
  height: number;
  subject: string;
  /** Exact Wikimedia Commons file title. */
  commonsTitle: string;
  commonsUrl: string;
  author: string;
  license: "CC BY-SA 3.0" | "CC BY-SA 4.0";
  licenseUrl: string;
};

/**
 * Photographs downloaded from Wikimedia Commons (resized to 1600px on the
 * long edge, otherwise unmodified). Each one is reused under its CC BY-SA
 * licence with attribution to the original author.
 */
export const PHOTOS = {
  peoplesPark: {
    src: "/images/landmarks/peoples-park.jpg",
    width: 1600,
    height: 1205,
    subject: "Valenzuela People's Park",
    commonsTitle: "File:Valenzuela People's Park, Mar 2024.jpg",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Valenzuela_People%27s_Park,_Mar_2024.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  peoplesParkAerial: {
    src: "/images/landmarks/peoples-park-aerial.jpg",
    width: 1600,
    height: 1200,
    subject: "Valenzuela People's Park, Town Center & City Hall Complex (aerial)",
    commonsTitle:
      "File:Valenzuela People's Park, Town Center, City Hall Complex, MacArthur Highway-Malinta NB drone (Valenzuela City; 07-01-2026).jpg",
    commonsUrl:
      "https://commons.wikimedia.org/wiki/File:Valenzuela_People%27s_Park,_Town_Center,_City_Hall_Complex,_MacArthur_Highway-Malinta_NB_drone_(Valenzuela_City;_07-01-2026).jpg",
    author: "Patrickroque01",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  poloChurch: {
    src: "/images/landmarks/polo-church.jpg",
    width: 1600,
    height: 1205,
    subject: "San Diego de Alcala Parish Church (Polo Church)",
    commonsTitle: "File:Polo Church, Valenzuela, Mar 2026.jpg",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Polo_Church,_Valenzuela,_Mar_2026.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  arkongBato: {
    src: "/images/landmarks/arkong-bato.jpg",
    width: 1600,
    height: 1205,
    subject: "Arkong Bato",
    commonsTitle: "File:Arkong Bato, Valenzuela City, Mar 2024.jpg",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Arkong_Bato,_Valenzuela_City,_Mar_2024.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  museoValenzuela: {
    src: "/images/landmarks/museo-valenzuela.jpg",
    width: 1600,
    height: 1200,
    subject: "Museo ng Valenzuela",
    commonsTitle: "File:Museo Valenzuela, Valenzuela City (March 2020).jpg",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Museo_Valenzuela,_Valenzuela_City_(March_2020).jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  pioValenzuelaMuseum: {
    src: "/images/landmarks/pio-valenzuela-museum.jpg",
    width: 1600,
    height: 1205,
    subject: "Museo ni Dr. Pio Valenzuela",
    commonsTitle: "File:Dr. Pio Valenzuela Museum, Mar 2024.jpg",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:Dr._Pio_Valenzuela_Museum,_Mar_2024.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  fatimaShrine: {
    src: "/images/landmarks/fatima-shrine.jpg",
    width: 1600,
    height: 1205,
    subject: "National Shrine of Our Lady of Fatima",
    commonsTitle: "File:National Shrine of Our Lady of Fatima, Valenzuela, Jul 2024.jpg",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:National_Shrine_of_Our_Lady_of_Fatima,_Valenzuela,_Jul_2024.jpg",
    author: "Ralff Nestor Nacor",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  astrodome: {
    src: "/images/landmarks/astrodome.jpg",
    width: 1600,
    height: 1200,
    subject: "Valenzuela City Astrodome",
    commonsTitle: "File:FvfValenzuela1152 03.JPG",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:FvfValenzuela1152_03.JPG",
    author: "Judgefloro",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  plv: {
    src: "/images/landmarks/plv.jpg",
    width: 1600,
    height: 1200,
    subject: "Pamantasan ng Lungsod ng Valenzuela (PLV)",
    commonsTitle: "File:FvfValenzuela0294 06.JPG",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:FvfValenzuela0294_06.JPG",
    author: "Judgefloro",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  cityHall: {
    src: "/images/landmarks/city-hall.jpg",
    width: 1200,
    height: 1600,
    subject: "Valenzuela City Hall",
    commonsTitle: "File:FvfNewCityHallValenzuela0566 07.JPG",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:FvfNewCityHallValenzuela0566_07.JPG",
    author: "Judgefloro",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  tullahanRiver: {
    src: "/images/landmarks/tullahan-river.jpg",
    width: 1600,
    height: 1200,
    subject: "Tullahan River at Marulas",
    commonsTitle: "File:FvfTullahan0005 01.JPG",
    commonsUrl: "https://commons.wikimedia.org/wiki/File:FvfTullahan0005_01.JPG",
    author: "Judgefloro",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
} satisfies Record<string, PhotoAttribution>;

export type PhotoKey = keyof typeof PHOTOS;

export const ALL_PHOTOS: PhotoAttribution[] = Object.values(PHOTOS);
