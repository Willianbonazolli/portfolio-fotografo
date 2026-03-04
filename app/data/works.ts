export interface Work {
  id: number;
  src: string;
  alt: string;
  title?: string;
  category?: string;
  artist?: string;
  source?: string;
  artistLink?: string;
  sourceLink?: string;
}

export const works: Work[] = [
  {
    id: 1,
    src: "/foto1.jpg", 
    alt: "Chelsey Marques",
    artist: "Chelsey Marques",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@astro_civil",
    sourceLink: "https://unsplash.com/pt-br/fotografias/uma-sombra-de-uma-pessoa-em-uma-superficie-de-metal-M4-xrT1jNwQ"
  },
  {
    id: 2,
    src: "/foto2.jpg",
    alt: "Monisha Selvakumar",
    artist: "Monisha Selvakumar",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@monishaselv",
    sourceLink: "https://unsplash.com/pt-br/fotografias/uma-pessoa-em-um-vestido-branco-em-pe-na-frente-de-uma-arvore-que-caiu-DLJGFbUElWY"
  },
  {
    id: 3,
    src: "/foto3.jpg",
    alt: "Claudia Soraya",
    artist: "Claudia Soraya",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@claudiasoraya",
    sourceLink: "https://unsplash.com/pt-br/fotografias/mulher-tocando-tecido-branco-3m15w5sirVs"
  },
  {
    id: 4,
    src: "/foto4.jpg",
    alt: "Daniel Tseng",
    artist: "Daniel Tseng",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@daniel840528",
    sourceLink: "https://unsplash.com/pt-br/fotografias/foto-em-tons-de-cinza-da-porta-de-vidro-transparente-emoldurada-de-madeira-3OC0aqDgZC0"
  },
  {
    id: 5,
    src: "/foto5.jpg",
    alt: "Yomex Owo",
    artist: "Yomex Owo",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@yomex4life",
    sourceLink: "https://unsplash.com/pt-br/fotografias/mulher-no-vestido-branco-em-pe-sobre-folhas-secas-marrons-durante-o-dia-GcXfop785Z4"
  },
  {
    id: 6,
    src: "/foto6.jpg",
    alt: "Mouaadh Tobok",
    artist: "Mouaadh Tobok",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@moaztobok",
    sourceLink: "https://unsplash.com/pt-br/fotografias/uma-arvore-solitaria-no-nevoeiro-em-uma-colina-FgbDtEQOu9Q"
  }
];

export interface BackgroundImage {
  src: string;
  artist: string;
  source: string;
  artistLink: string;
  sourceLink: string;
}

export const backgrounds: BackgroundImage[] = [
  {
    src: "/background.avif",
    artist: "Gabriel",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@natural",
    sourceLink: "https://unsplash.com/pt-br/fotografias/homem-em-pe-na-grama-h73jxsQwecc"
  },
  {
    src: "/background2.jpg",
    artist: "Brice Cooper",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@brice_cooper18",
    sourceLink: "https://unsplash.com/pt-br/fotografias/um-aviao-queimado-sentado-no-meio-de-uma-floresta-fk8U75Sf__A"
  },
  {
    src: "/background3.jpg",
    artist: "Bruno Guerrero",
    source: "Unsplash",
    artistLink: "https://unsplash.com/pt-br/@pray4bokeh",
    sourceLink: "https://unsplash.com/pt-br/fotografias/uma-aranha-em-uma-parede-ZlVrYQff7vE"
  },
];