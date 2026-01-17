export interface HouseColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface House {
  id: string;
  name: string;
  words: string;
  region: string;
  description: string;
  colors: HouseColors;
  image: string; // URL for background
  sigil: string; // Emoji or URL
}

export interface Character {
  id: string;
  name: string;
  houseId: string;
  title: string;
  quote: string;
  bio: string;
  image: string;
  tags: string[];
}

// Declaration for the global Lenis object if accessed directly
declare global {
  interface Window {
    Lenis: any;
    lenis?: any; // The active instance
  }
}
