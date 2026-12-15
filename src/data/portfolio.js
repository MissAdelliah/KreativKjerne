function video(category, brand) {
  return {
    category,
    brand,
    src: "",
    poster: "",
    captions: "",
  };
}

function createImagePlaceholders() {
  return Array.from({ length: 12 }, (_, index) => ({
    src: "",
    alt: `Porteføljebilde ${index + 1}`,
  }));
}

export const portfolios = {
  duo: {
    videos: [
      video("Apper & digitale tjenester", "Ønsk"),
      video("Produkter", "Jif"),
      video("Hudpleie", "Jif"),
      video("Livsstil & trening", "ICANIWILL"),
      video("Opplevelser", "ICANIWILL"),
      video("Reise", "ICANIWILL"),
    ],

    images: createImagePlaceholders(),
  },

  madeleine: {
    videos: [
      video("Apper & digitale tjenester", "Ønsk"),
      video("Produkter", "Jif"),
      video("Hudpleie", "Jif"),
      video("Livsstil & trening", "ICANIWILL"),
      video("Opplevelser", "ICANIWILL"),
      video("Reise", "ICANIWILL"),
    ],

    images: createImagePlaceholders(),
  },

  daniel: {
    videos: [
      video("Apper & digitale tjenester", "Ønsk"),
      video("Mat & drikke", "Wolt"),
      video("Gaming", "Jif"),
      video("Teknologi & gadgets", "Advokat Hjelp"),
      video("Opplevelser", "LEGO"),
      video("Reise", "Taxi"),
    ],

    images: createImagePlaceholders(),
  },
};
