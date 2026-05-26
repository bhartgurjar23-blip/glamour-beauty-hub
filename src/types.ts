export type Service = {
  id: string;
  name: string;
  description: string;
  category: "Hair" | "Makeup" | "Bridal" | "Skin" | "Nails";
  iconName: string;
};

export type Testimonial = {
  id: string;
  name: string;
  review: string;
  rating: number;
  image?: string;
};

export type GalleryImage = {
  id: string;
  url: string;
  category: "Bridal" | "Hair" | "Makeup" | "Nails" | "Interior";
  span?: boolean;
};
