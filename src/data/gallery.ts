import { images } from "./images";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  /** grid span classes on larger screens */
  span: string;
  position?: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: images.barista,
    alt: "A barista pouring latte art into a ceramic cup",
    caption: "Latte art, poured by hand",
    span: "row-span-2",
  },
  {
    src: images.donutAssortment,
    alt: "A tray of colourful glazed donuts",
    caption: "Colourful donuts",
    span: "",
  },
  {
    src: images.friends,
    alt: "Two friends laughing over coffee and donuts by the window",
    caption: "Good coffee, better company",
    span: "sm:col-span-2",
  },
  {
    src: images.avocadoToast,
    alt: "Avocado toast with a poached egg beside a cappuccino",
    caption: "Breakfast and brunch",
    span: "",
  },
  {
    src: images.cafeInterior,
    alt: "Coffee and cake on an oak table in a bright café with arches",
    caption: "A cosy corner",
    span: "row-span-2",
    position: "50% 60%",
  },
  {
    src: images.cappuccino,
    alt: "A cappuccino dusted with cocoa, seen from above",
    caption: "Freshly brewed",
    span: "",
    position: "44% 50%",
  },
  {
    src: images.matchaLatte,
    alt: "A matcha latte with leaf latte art",
    caption: "Matcha moments",
    span: "",
  },
  {
    src: images.hero,
    alt: "A latte and donuts on a table in a warm café",
    caption: "Your table is waiting",
    span: "sm:col-span-2",
    position: "75% 50%",
  },
];
