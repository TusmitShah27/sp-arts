
export enum GalleryCategory {
  PORTRAITS = 'Portraits',
  RELIGIOUS = 'Religious Figures',
  CUSTOM = 'Custom Designs',
  FRAMES = 'Frames',
}

export interface GalleryItem {
  id: number;
  category: GalleryCategory;
  imageUrl: string;
  title: string;
}
