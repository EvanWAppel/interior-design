// Styles added in the redesign (D-011), drafted from cited sources; every fact carries a
// source in `sources`, and each is fact-checked through CONTENT-REVIEW.md before launch.
import type { Style } from "./types.ts";

// Drafted 2026-12-26 by a research subagent from the cited pages; see each style's sources.
export const NEW_STYLES: Style[] = [
  {
    "slug": "bauhaus",
    "name": "Bauhaus",
    "era": "1919–1933",
    "start": 1919,
    "end": 1933,
    "summary": "The look of a German design school: plain geometry, tubular steel and glass, made with mass production in mind.",
    "essay": [
      "The Bauhaus was a school of art and design founded by Walter Gropius in Weimar in 1919. It set out to join craft and fine art, and to bring an artist's eye to mass production. Students trained in workshops for metal, furniture, weaving, wall painting and print. The school moved to Dessau in 1925, into a building Gropius designed, and then to Berlin in 1932. It closed in 1933 under pressure from the Nazi regime.",
      "A Bauhaus room is built from simple geometric shapes with no added decoration. Furniture is light and open: Marcel Breuer bent tubular steel into chairs after admiring the frame of his first bicycle. Lamps are made of discs, cylinders and spheres. The wall painting workshop tested links between the primary colours and the circle, square and triangle. When Gropius, Breuer and Mies van der Rohe moved to the United States, the ideas fed into American mid-century modern design."
    ],
    "tells": [
      {
        "h": "Tubular steel",
        "p": "Chair frames are bent steel tube, with seats and backs of stretched fabric or leather."
      },
      {
        "h": "Plain geometry",
        "p": "Objects are built from circles, spheres, cylinders and rectangles, with no applied ornament."
      },
      {
        "h": "Primary colours",
        "p": "Yellow, red and blue are paired with the triangle, square and circle and used in flat blocks."
      },
      {
        "h": "Walls of glass",
        "p": "Large glass walls, flat roofs and an asymmetric plan bring light into plain rooms."
      },
      {
        "h": "Honest materials",
        "p": "Concrete, steel and glass are left on show instead of being disguised."
      },
      {
        "h": "Lower-case type",
        "p": "Signs and print use plain sans-serif letters, often all in lower case."
      }
    ],
    "materials": [
      "Bent tubular steel",
      "Glass",
      "Poured concrete",
      "Leather and Eisengarn (waxed cotton thread)",
      "Silver plate and brass",
      "Ebony",
      "Woven textiles"
    ],
    "motifs": [
      "Circle, square and triangle",
      "Flat blocks of primary colour",
      "Spheres and cylinders",
      "Asymmetric layouts",
      "Lower-case sans-serif lettering"
    ],
    "palette": [
      {
        "name": "Chrome yellow",
        "hex": "#e8b923"
      },
      {
        "name": "Signal red",
        "hex": "#c8202f"
      },
      {
        "name": "Cobalt blue",
        "hex": "#1f4fa0"
      },
      {
        "name": "Plaster white",
        "hex": "#f2efe6"
      },
      {
        "name": "Steel grey",
        "hex": "#9ea3a8"
      },
      {
        "name": "Graphite",
        "hex": "#2b2b2b"
      },
      {
        "name": "Brass",
        "hex": "#b08d57"
      }
    ],
    "relatives": [
      {
        "name": "Mid-century modern",
        "text": "The American version grew partly from the Bauhaus, carried over by Gropius, Breuer and Mies van der Rohe."
      },
      {
        "name": "Minimalism",
        "text": "Takes the Bauhaus habit of stripping things back further, usually with even less colour."
      },
      {
        "name": "Industrial",
        "text": "Both leave steel and concrete on show, but industrial reuses old factory buildings where the Bauhaus designed new ones."
      },
      {
        "name": "Scandinavian",
        "text": "Shares the aim of plain, useful objects for ordinary homes, but prefers pale wood to steel."
      },
      {
        "name": "Art Deco",
        "text": "Also loves geometry, but adds the ornament and luxury the Bauhaus left out."
      }
    ],
    "pieces": [
      {
        "name": "Wassily Chair",
        "by": "Marcel Breuer",
        "year": "1925–26",
        "note": "Bent tubular steel, inspired by a bicycle frame.",
        "url": "https://en.wikipedia.org/wiki/Wassily_Chair"
      },
      {
        "name": "Wagenfeld table lamp",
        "by": "Wilhelm Wagenfeld and Carl Jakob Jucker",
        "year": "1924",
        "note": "Disc base, cylinder stem, spherical glass shade.",
        "url": "https://en.wikipedia.org/wiki/Wilhelm_Wagenfeld"
      },
      {
        "name": "Tea infuser MT 49",
        "by": "Marianne Brandt",
        "year": "1924",
        "note": "Silver and ebony, made by hand in the metal workshop.",
        "url": "https://bauhauskooperation.de/en/knowledge/the-bauhaus/works/metal/tea-infuser-mt-49"
      },
      {
        "name": "Bauhaus Dessau building",
        "by": "Walter Gropius",
        "year": "1925–26",
        "note": "Glass curtain wall, flat roofs, no single front.",
        "url": "https://en.wikipedia.org/wiki/Bauhaus_Dessau"
      }
    ],
    "history": [
      {
        "y": "1919",
        "t": "Walter Gropius founds the Bauhaus in Weimar on 1 April."
      },
      {
        "y": "1923",
        "t": "The school shows its work in an exhibition that includes the experimental Haus am Horn."
      },
      {
        "y": "1925",
        "t": "The Bauhaus moves to Dessau."
      },
      {
        "y": "1926",
        "t": "The new Dessau building by Gropius opens."
      },
      {
        "y": "1932",
        "t": "The school relocates to Berlin."
      },
      {
        "y": "1933",
        "t": "The Bauhaus closes under pressure from the Nazi regime."
      }
    ],
    "links": [
      {
        "label": "Photos on Pinterest",
        "url": "https://www.pinterest.com/search/pins/?q=bauhaus%20interior"
      },
      {
        "label": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      }
    ],
    "room": {
      "scene": "Bauhaus"
    },
    "tile": {
      "bg": "#e8b923",
      "family": "Jost:wght@700",
      "css": "font-family: Jost, sans-serif; font-weight: 700; text-transform: lowercase; letter-spacing: -0.02em; font-size: 1.15em"
    },
    "sources": [
      {
        "field": "era",
        "claim": "Founded 1919, closed 1933",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "essay[0]",
        "claim": "Founded by Walter Gropius in Weimar on 1 April 1919",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "essay[0]",
        "claim": "Aimed at a Gesamtkunstwerk combining crafts and fine arts, unifying artistic vision with mass production",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "essay[0]",
        "claim": "Breuer led the cabinet-making (furniture) workshop at Dessau",
        "url": "https://en.wikipedia.org/wiki/Wassily_Chair"
      },
      {
        "field": "essay[0]",
        "claim": "Marianne Brandt worked in the metal workshop",
        "url": "https://en.wikipedia.org/wiki/Marianne_Brandt"
      },
      {
        "field": "essay[0]",
        "claim": "Gunta Stölzl directed the weaving workshop",
        "url": "https://en.wikipedia.org/wiki/Gunta_St%C3%B6lzl"
      },
      {
        "field": "essay[0]",
        "claim": "Kandinsky's questionnaire was run with students of the mural (wall) painting workshop in 1923",
        "url": "https://artsandculture.google.com/story/OwURAJwcVUkTow"
      },
      {
        "field": "essay[0]",
        "claim": "Herbert Bayer was director of printing and advertising",
        "url": "https://en.wikipedia.org/wiki/Herbert_Bayer"
      },
      {
        "field": "essay[0]",
        "claim": "Moved to Dessau in 1925, Berlin in late 1932, closed 1933 under Nazi pressure",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "essay[0]",
        "claim": "Bauhaus Dessau building designed by Walter Gropius",
        "url": "https://en.wikipedia.org/wiki/Bauhaus_Dessau"
      },
      {
        "field": "essay[1]",
        "claim": "Simple geometric shapes like rectangles and spheres, without elaborate decorations",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "essay[1]",
        "claim": "Breuer bought his first bicycle in 1925 and was impressed by the lightness of its tubular steel frame",
        "url": "https://en.wikipedia.org/wiki/Wassily_Chair"
      },
      {
        "field": "essay[1]",
        "claim": "Wagenfeld lamp: circular base, cylindrical shaft, spherical shade",
        "url": "https://www.moma.org/collection/works/4056"
      },
      {
        "field": "essay[1]",
        "claim": "Questionnaire asked students to associate triangle, square, circle with yellow, red, blue",
        "url": "https://artsandculture.google.com/story/OwURAJwcVUkTow"
      },
      {
        "field": "essay[1]",
        "claim": "Gropius, Mies van der Rohe moved to the US and shaped American mid-century modern; it was an American reflection of the Bauhaus",
        "url": "https://en.wikipedia.org/wiki/Mid-century_modern"
      },
      {
        "field": "essay[1]",
        "claim": "Gropius and Breuer taught at the Harvard Graduate School of Design",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "tells[0]",
        "claim": "Wassily Chair uses bent tubular steel and Eisengarn; later leather-strap version",
        "url": "https://en.wikipedia.org/wiki/Wassily_Chair"
      },
      {
        "field": "tells[1]",
        "claim": "Simple geometric shapes without elaborate decorations",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "tells[2]",
        "claim": "Triangle yellow, square red, circle blue; result used in 1923 wall compositions by the mural painting studio",
        "url": "https://artsandculture.google.com/story/OwURAJwcVUkTow"
      },
      {
        "field": "tells[3]",
        "claim": "Dessau building: glass curtain wall, flat roof, asymmetrical layout",
        "url": "https://en.wikipedia.org/wiki/Bauhaus_Dessau"
      },
      {
        "field": "tells[4]",
        "claim": "Emphasis on newly developed materials such as poured concrete and exposed steel",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "tells[5]",
        "claim": "Bayer adopted all-lowercase sans-serif typefaces for most Bauhaus publications",
        "url": "https://en.wikipedia.org/wiki/Herbert_Bayer"
      },
      {
        "field": "materials",
        "claim": "Brandt tea sets in silver plate and brass with ebony handles",
        "url": "https://en.wikipedia.org/wiki/Marianne_Brandt"
      },
      {
        "field": "materials",
        "claim": "Wagenfeld lamp in chromed metal and glass",
        "url": "https://www.moma.org/collection/works/4056"
      },
      {
        "field": "materials",
        "claim": "Stölzl's weaving workshop produced textiles, sold via Polytex from 1930",
        "url": "https://en.wikipedia.org/wiki/Gunta_St%C3%B6lzl"
      },
      {
        "field": "pieces[0]",
        "claim": "Wassily Chair, Marcel Breuer, 1925–1926",
        "url": "https://en.wikipedia.org/wiki/Wassily_Chair"
      },
      {
        "field": "pieces[1]",
        "claim": "Wagenfeld lamp designed 1924 with Karl J. Jucker",
        "url": "https://en.wikipedia.org/wiki/Wilhelm_Wagenfeld"
      },
      {
        "field": "pieces[1]",
        "claim": "Table lamp by Wilhelm Wagenfeld and Carl Jakob Jucker, 1923–24, Bauhaus Metal Workshop",
        "url": "https://www.moma.org/collection/works/4056"
      },
      {
        "field": "pieces[2]",
        "claim": "Tea infuser MT 49, Marianne Brandt, 1924, silver and ebony",
        "url": "https://bauhauskooperation.de/en/knowledge/the-bauhaus/works/metal/tea-infuser-mt-49"
      },
      {
        "field": "pieces[2]",
        "claim": "The tea infuser was hand-fabricated despite its machine-like look",
        "url": "https://www.metmuseum.org/art/collection/search/491299"
      },
      {
        "field": "pieces[3]",
        "claim": "Bauhaus Dessau by Walter Gropius, 1925–1926; glass curtain wall, flat roof, no traditional front",
        "url": "https://en.wikipedia.org/wiki/Bauhaus_Dessau"
      },
      {
        "field": "history[0]",
        "claim": "Founded 1 April 1919 in Weimar",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "history[1]",
        "claim": "1923 exhibition of the experimental Haus am Horn",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "history[2]",
        "claim": "Moved to Dessau in 1925",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "history[3]",
        "claim": "New Dessau facilities inaugurated late 1926",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "history[4]",
        "claim": "Relocated to Berlin in late 1932",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "history[5]",
        "claim": "Closed 1933 under pressure from the Nazi regime",
        "url": "https://en.wikipedia.org/wiki/Bauhaus"
      },
      {
        "field": "relatives[0]",
        "claim": "American mid-century modern was a reflection of the International and Bauhaus movements; Gropius and Mies moved to the US",
        "url": "https://en.wikipedia.org/wiki/Mid-century_modern"
      }
    ]
  },
  {
    "slug": "art-nouveau",
    "name": "Art Nouveau",
    "era": "1890–1910",
    "start": 1890,
    "end": 1910,
    "summary": "Whiplash curves, plant forms, stained glass and ironwork, with every detail of a room designed to match.",
    "essay": [
      "Art Nouveau was an international style, popular between 1890 and 1910. It took its name from the Maison de l'Art Nouveau, a gallery the dealer Siegfried Bing opened in Paris in 1895. It had other names elsewhere: Jugendstil in Germany, Stile Liberty in Italy, Modernisme in Catalonia and Secession in Austria. Designers drew on Japanese prints and the Arts and Crafts movement. By the start of the First World War it was largely exhausted, and Art Deco took its place.",
      "Its designers wanted architecture, furniture and decoration to work as one. In the Hôtel Tassel in Brussels, finished in 1893, Victor Horta designed everything from the iron columns to the mosaic floors and the door handles. The key line is the whiplash: an asymmetric S-curve modelled on stems, roots and flowers. Iron, glass, ceramics, wood and mosaic were shaped to follow it. Lilies, irises, dragonflies, peacocks and swans appear again and again."
    ],
    "tells": [
      {
        "h": "Whiplash curves",
        "p": "Lines bend into long, asymmetric S-curves that coil like a flicked whip."
      },
      {
        "h": "Stems and flowers",
        "p": "Plant stalks become lamp stands, railings and frames, some likened to lily of the valley."
      },
      {
        "h": "Coloured glass",
        "p": "Stained glass fills skylights, panels and lampshades."
      },
      {
        "h": "Curling ironwork",
        "p": "Iron is left on view and cast or wrought into plant-like shapes."
      },
      {
        "h": "Mosaic floors",
        "p": "Floors and walls carry mosaic arabesques in floral and leafy forms."
      },
      {
        "h": "One design throughout",
        "p": "Architecture, furniture and fittings share one style, down to the door handles."
      }
    ],
    "materials": [
      "Cast and wrought iron",
      "Stained glass",
      "Copper-foiled leaded glass",
      "Ceramics",
      "Carved wood",
      "Mosaic"
    ],
    "motifs": [
      "The whiplash line",
      "Lilies, irises and water lilies",
      "Dragonflies and butterflies",
      "Peacocks and swans",
      "Stems and roots"
    ],
    "palette": [
      {
        "name": "Métro green",
        "hex": "#3f5e48"
      },
      {
        "name": "Lily cream",
        "hex": "#efe6cf"
      },
      {
        "name": "Peacock blue",
        "hex": "#1f6f78"
      },
      {
        "name": "Amber glass",
        "hex": "#c98a2b"
      },
      {
        "name": "Iris violet",
        "hex": "#6d5a8f"
      },
      {
        "name": "Old bronze",
        "hex": "#7a5a35"
      },
      {
        "name": "Dusty rose",
        "hex": "#b5756d"
      }
    ],
    "relatives": [
      {
        "name": "Arts and Crafts",
        "text": "One of Art Nouveau's sources, sharing its respect for handmade work."
      },
      {
        "name": "Art Deco",
        "text": "Replaced Art Nouveau in the 1920s, trading organic curves for crisper geometry."
      },
      {
        "name": "Victorian",
        "text": "Overlaps in date with late Victorian rooms, but swaps revived historic patterns for lines taken from plants."
      },
      {
        "name": "Bauhaus",
        "text": "Part of the modernism that followed it, and stripped away the ornament Art Nouveau loved."
      }
    ],
    "pieces": [
      {
        "name": "Hôtel Tassel",
        "by": "Victor Horta",
        "year": "1893",
        "note": "Brussels town house with whiplash mosaics and an iron-and-glass stair hall.",
        "url": "https://en.wikipedia.org/wiki/H%C3%B4tel_Tassel"
      },
      {
        "name": "Cyclamen wall hanging",
        "by": "Hermann Obrist",
        "year": "1895",
        "note": "Embroidered stems and roots that gave the whiplash its name.",
        "url": "https://en.wikipedia.org/wiki/Whiplash_(decorative_art)"
      },
      {
        "name": "Paris Métro entrances",
        "by": "Hector Guimard",
        "year": "1900",
        "note": "Green-painted cast iron and glass, 86 still standing.",
        "url": "https://en.wikipedia.org/wiki/Paris_M%C3%A9tro_entrances_by_Hector_Guimard"
      },
      {
        "name": "Tiffany lamp",
        "by": "Tiffany Studios (designs by Clara Driscoll)",
        "year": "1890s–1920s",
        "note": "Coloured glass joined with copper foil.",
        "url": "https://en.wikipedia.org/wiki/Tiffany_lamp"
      }
    ],
    "history": [
      {
        "y": "1893",
        "t": "Victor Horta completes the Hôtel Tassel in Brussels."
      },
      {
        "y": "1895",
        "t": "Siegfried Bing opens the Maison de l'Art Nouveau in Paris, giving the style its name."
      },
      {
        "y": "1895",
        "t": "Hermann Obrist makes his Cyclamen hanging, whose curves critics call the whiplash."
      },
      {
        "y": "1900",
        "t": "The Paris Exposition Universelle shows the style to the world, and Guimard's Métro entrances begin to appear."
      },
      {
        "y": "1901",
        "t": "Gallé, Majorelle and others form the École de Nancy."
      },
      {
        "y": "1914",
        "t": "With the First World War the style is largely exhausted."
      }
    ],
    "links": [
      {
        "label": "Photos on Pinterest",
        "url": "https://www.pinterest.com/search/pins/?q=art%20nouveau%20interior"
      },
      {
        "label": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      }
    ],
    "room": {
      "scene": "Art Nouveau"
    },
    "tile": {
      "bg": "#3f5e48",
      "family": "Cinzel Decorative:wght@700",
      "css": "font-family: 'Cinzel Decorative', serif; font-weight: 700; font-size: 0.82em"
    },
    "sources": [
      {
        "field": "era",
        "claim": "Popular between 1890 and 1910",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[0]",
        "claim": "Siegfried Bing opened the Maison de l'Art Nouveau in Paris in 1895, which gave the movement its name",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[0]",
        "claim": "Regional names: Jugendstil, Stile Liberty, Modernisme, Secession",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[0]",
        "claim": "Influenced by Japanese woodblock prints and the Arts and Crafts movement",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[0]",
        "claim": "By 1914 largely exhausted; replaced in the 1920s by Art Deco and modernism",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[1]",
        "claim": "Gesamtkunstwerk unifying architecture, furnishings and art in the interior",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[1]",
        "claim": "Hôtel Tassel by Horta, Brussels, 1892–1893; iron columns, whiplash mosaic floors, every element down to door handles",
        "url": "https://en.wikipedia.org/wiki/H%C3%B4tel_Tassel"
      },
      {
        "field": "essay[1]",
        "claim": "Whiplash: asymmetrical sinuous S-curve modelled on vegetal forms and stems and roots",
        "url": "https://en.wikipedia.org/wiki/Whiplash_(decorative_art)"
      },
      {
        "field": "essay[1]",
        "claim": "Iron, glass, ceramics, wood, mosaics and stained glass used",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "essay[1]",
        "claim": "Motifs: iris, water lily, swan, peacock, dragonfly, butterfly",
        "url": "https://en.wikipedia.org/wiki/Whiplash_(decorative_art)"
      },
      {
        "field": "tells[0]",
        "claim": "An ornamental S-curve that writhes and coils",
        "url": "https://www.vam.ac.uk/articles/the-whiplash"
      },
      {
        "field": "tells[1]",
        "claim": "Métro entrances: sinuous stalks holding lights and signs, compared to lily of the valley",
        "url": "https://en.wikipedia.org/wiki/Paris_M%C3%A9tro_entrances_by_Hector_Guimard"
      },
      {
        "field": "tells[2]",
        "claim": "Stained glass cupolas; Tiffany leaded-glass lamps; Tassel stained glass panels",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "tells[3]",
        "claim": "Curling wrought-iron railing; Métro entrances in cast iron",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "tells[4]",
        "claim": "Mosaic floors and walls decorated with arabesques in floral and vegetal forms",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "tells[5]",
        "claim": "Horta attended to every interior element, from door handles to stained glass",
        "url": "https://en.wikipedia.org/wiki/H%C3%B4tel_Tassel"
      },
      {
        "field": "materials",
        "claim": "Tiffany lamps use the copper-foil technique",
        "url": "https://en.wikipedia.org/wiki/Tiffany_lamp"
      },
      {
        "field": "motifs",
        "claim": "Whiplash modelled after cyclamen, iris, orchid, water lily, swan, peacock, dragonfly, butterfly",
        "url": "https://en.wikipedia.org/wiki/Whiplash_(decorative_art)"
      },
      {
        "field": "pieces[0]",
        "claim": "Hôtel Tassel, Victor Horta, 1892–1893, Brussels",
        "url": "https://en.wikipedia.org/wiki/H%C3%B4tel_Tassel"
      },
      {
        "field": "pieces[1]",
        "claim": "Obrist's 1895 Cyclamen panel, dubbed 'coup de fouet' (whiplash) by critics",
        "url": "https://en.wikipedia.org/wiki/Whiplash_(decorative_art)"
      },
      {
        "field": "pieces[2]",
        "claim": "Guimard entrances 1900–1913, cast iron and glass, painted green, 86 of about 141 remain",
        "url": "https://en.wikipedia.org/wiki/Paris_M%C3%A9tro_entrances_by_Hector_Guimard"
      },
      {
        "field": "pieces[3]",
        "claim": "Tiffany Studios lamps 1893 to the 1920s; Clara Driscoll master designer; copper foil",
        "url": "https://en.wikipedia.org/wiki/Tiffany_lamp"
      },
      {
        "field": "history[0]",
        "claim": "Hôtel Tassel 1893",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "history[1]",
        "claim": "Bing gallery 1895",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "history[2]",
        "claim": "Obrist Cyclamen 1895, dubbed whiplash",
        "url": "https://en.wikipedia.org/wiki/Whiplash_(decorative_art)"
      },
      {
        "field": "history[3]",
        "claim": "1900 Exposition Universelle showcased Art Nouveau; Guimard entrances from 1900",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "history[4]",
        "claim": "École de Nancy founded 1901 with Gallé and Majorelle",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "history[5]",
        "claim": "By 1914 largely exhausted",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "relatives[0]",
        "claim": "Arts and Crafts movement influenced Art Nouveau",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      },
      {
        "field": "relatives[1]",
        "claim": "Replaced in the 1920s by Art Deco and modernism",
        "url": "https://en.wikipedia.org/wiki/Art_Nouveau"
      }
    ]
  },
  {
    "slug": "1970s",
    "name": "1970s",
    "era": "1970–1979",
    "start": 1970,
    "end": 1979,
    "summary": "Earth tones, shag carpet and sunken seating, in a decade that swung from pop plastics to rattan, macramé and houseplants.",
    "essay": [
      "Western homes in the 1970s were full of earthy colour. Avocado green, harvest gold and burnt orange were common on cars, shag carpets and household appliances. Shag, with a long cut pile in synthetic fibre, was often laid wall to wall. Built-in seating sank into the floor in conversation pits, a feature seen across Europe and North America from the 1950s. Seating sat low, and Michel Ducaroy's Togo, designed for Ligne Roset in 1973, was made entirely of foam.",
      "The decade changed direction halfway through. The early years brought pop art, bright colour and newly available plastic furniture. After the 1973 oil crisis, recession and high unemployment, homes turned to nature and a homespun look: wood and rattan, Victorian florals and crafts such as macramé. Macramé came back for wall hangings, plant hangers and bedspreads, and houseplants were everywhere. Lava lamps and bean bags, both tied to hippie culture, added to the relaxed mood."
    ],
    "tells": [
      {
        "h": "Shag carpet",
        "p": "Long-pile shag runs wall to wall, often in avocado, gold or orange."
      },
      {
        "h": "Coloured appliances",
        "p": "Fridges and cookers come in avocado green or harvest gold."
      },
      {
        "h": "Sunken seating",
        "p": "Built-in seats set into a dip in the floor gather people round the middle of the room."
      },
      {
        "h": "Macramé and plants",
        "p": "Knotted wall hangings and hanging plant holders fill walls and windows."
      },
      {
        "h": "Wood and rattan",
        "p": "Wood panelling lines the walls, with rattan or cane chairs beside it."
      },
      {
        "h": "Low, soft seating",
        "p": "Sofas are low and modular, some made entirely of foam with no hard frame."
      }
    ],
    "materials": [
      "Synthetic shag pile",
      "Wood panelling",
      "Rattan and cane",
      "Corduroy and velvet",
      "Plastic",
      "Upholstery foam",
      "Brass"
    ],
    "motifs": [
      "Macramé knots",
      "Ferns and rubber plants",
      "Victorian florals",
      "Lava-lamp blobs",
      "Pop-art colour"
    ],
    "palette": [
      {
        "name": "Harvest gold",
        "hex": "#d4a017"
      },
      {
        "name": "Avocado green",
        "hex": "#6b7a2a"
      },
      {
        "name": "Burnt orange",
        "hex": "#c5581f"
      },
      {
        "name": "Chocolate brown",
        "hex": "#4a2c1a"
      },
      {
        "name": "Tan leather",
        "hex": "#b07f4f"
      },
      {
        "name": "Rust",
        "hex": "#9c3d1f"
      },
      {
        "name": "Oatmeal cream",
        "hex": "#efe3c4"
      }
    ],
    "relatives": [
      {
        "name": "Mid-century modern",
        "text": "Came just before and handed on the conversation pit, an early well-known example being the 1958 Miller House."
      },
      {
        "name": "Bohemian",
        "text": "Shares the macramé, rattan and houseplants, but mixes eras and cultures rather than one decade's palette."
      },
      {
        "name": "Scandinavian",
        "text": "Shag pile was inspired partly by traditional Scandinavian rugs, remade in new synthetic fibres."
      },
      {
        "name": "Memphis",
        "text": "Followed in 1980 in Milan, swapping earth tones for loud, clashing colour."
      }
    ],
    "pieces": [
      {
        "name": "Togo sofa",
        "by": "Michel Ducaroy for Ligne Roset",
        "year": "1973",
        "note": "All foam, with quilted polyester covers.",
        "url": "https://www.ligne-roset.com/us/designers/michel-ducaroy"
      },
      {
        "name": "Sacco bean bag",
        "by": "Piero Gatti, Cesare Paolini and Franco Teodoro for Zanotta",
        "year": "1968",
        "note": "Shapeless seat aimed at the hippie community.",
        "url": "https://en.wikipedia.org/wiki/Bean_bag_chair"
      },
      {
        "name": "Lava lamp",
        "by": "Edward Craven Walker",
        "year": "1963",
        "note": "Linked with hippie and psychedelic culture.",
        "url": "https://en.wikipedia.org/wiki/Lava_lamp"
      },
      {
        "name": "Élysée Palace private apartments",
        "by": "Pierre Paulin",
        "year": "1971",
        "note": "Redecorated for President Georges Pompidou.",
        "url": "https://en.wikipedia.org/wiki/Pierre_Paulin"
      }
    ],
    "history": [
      {
        "y": "1968",
        "t": "Zanotta launches the Sacco bean bag."
      },
      {
        "y": "1971",
        "t": "Pierre Paulin redecorates private apartments at the Élysée Palace for President Pompidou."
      },
      {
        "y": "1972",
        "t": "The Sacco appears in an exhibition at the Museum of Modern Art in New York."
      },
      {
        "y": "1973",
        "t": "Michel Ducaroy designs the all-foam Togo for Ligne Roset."
      },
      {
        "y": "1973",
        "t": "The oil crisis and recession push interiors towards wood, rattan and handicrafts."
      },
      {
        "y": "1980",
        "t": "Memphis forms in Milan and loud postmodern colour takes over."
      }
    ],
    "links": [
      {
        "label": "Photos on Pinterest",
        "url": "https://www.pinterest.com/search/pins/?q=1970s%20interior%20design"
      },
      {
        "label": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/1970s"
      }
    ],
    "room": {
      "scene": "1970s"
    },
    "tile": {
      "bg": "#c5581f",
      "family": "Shrikhand",
      "css": "font-family: Shrikhand, serif; font-size: 1.2em"
    },
    "sources": [
      {
        "field": "essay[0]",
        "claim": "Avocado, with harvest gold and burnt orange, a common colour for automobiles, shag carpets and household appliances in the 1970s",
        "url": "https://en.wikipedia.org/wiki/Avocado_(color)"
      },
      {
        "field": "essay[0]",
        "claim": "Shag popular in the 1960s and 1970s; cut pile 1½–3 inches; new synthetic fibres",
        "url": "https://en.wikipedia.org/wiki/Shag_(fabric)"
      },
      {
        "field": "essay[0]",
        "claim": "Shag was often installed wall to wall",
        "url": "https://www.aol.com/articles/5-things-every-70s-home-231009002.html"
      },
      {
        "field": "essay[0]",
        "claim": "Conversation pits seen across Europe and North America from the 1950s to the 1970s",
        "url": "https://en.wikipedia.org/wiki/Conversation_pit"
      },
      {
        "field": "essay[0]",
        "claim": "Ducaroy designed Togo in 1973, all-foam seating with quilted polyester covers",
        "url": "https://www.ligne-roset.com/us/designers/michel-ducaroy"
      },
      {
        "field": "essay[0]",
        "claim": "Low-profile furniture and modular sofas typical of the look",
        "url": "https://blog.materialbank.com/1970s-inspired-design/"
      },
      {
        "field": "essay[1]",
        "claim": "Early decade dominated by pop art, vibrant colours, emerging technology and newly available plastic furniture; second half shaped by the 1973 oil crisis, recession and high unemployment",
        "url": "https://www.houzz.com.au/magazine/is-your-home-ready-for-a-1970s-revival-stsetivw-vs~44309097"
      },
      {
        "field": "essay[1]",
        "claim": "Return to nature and homespun ethos: Victorian florals, wood and rattan, macramé; houseplants all over the decade",
        "url": "https://www.houzz.com.au/magazine/is-your-home-ready-for-a-1970s-revival-stsetivw-vs~44309097"
      },
      {
        "field": "essay[1]",
        "claim": "Macramé resurged in the 1970s for wall hangings, bedspreads, plant hangers and other furnishings",
        "url": "https://en.wikipedia.org/wiki/Macram%C3%A9"
      },
      {
        "field": "essay[1]",
        "claim": "Lava lamps associated with hippie and psychedelia cultures",
        "url": "https://en.wikipedia.org/wiki/Lava_lamp"
      },
      {
        "field": "essay[1]",
        "claim": "Sacco's target user was the hippie community",
        "url": "https://en.wikipedia.org/wiki/Bean_bag_chair"
      },
      {
        "field": "tells[0]",
        "claim": "Shag colours avocado and harvest gold; wall-to-wall in orange, avocado, harvest gold",
        "url": "https://en.wikipedia.org/wiki/Shag_(fabric)"
      },
      {
        "field": "tells[1]",
        "claim": "Avocado and harvest gold common for household appliances",
        "url": "https://en.wikipedia.org/wiki/Avocado_(color)"
      },
      {
        "field": "tells[2]",
        "claim": "Built-in seating in a depressed section of floor that brings occupants closer together",
        "url": "https://en.wikipedia.org/wiki/Conversation_pit"
      },
      {
        "field": "tells[3]",
        "claim": "Macramé wall hangings and plant hangers in the 1970s",
        "url": "https://en.wikipedia.org/wiki/Macram%C3%A9"
      },
      {
        "field": "tells[4]",
        "claim": "Wood panelling and wood and rattan in 1970s interiors",
        "url": "https://www.houzz.com.au/magazine/is-your-home-ready-for-a-1970s-revival-stsetivw-vs~44309097"
      },
      {
        "field": "tells[4]",
        "claim": "Rattan or cane accent chairs and side tables",
        "url": "https://blog.materialbank.com/1970s-inspired-design/"
      },
      {
        "field": "tells[5]",
        "claim": "Togo all-foam seating; low-profile modular sofas",
        "url": "https://www.ligne-roset.com/us/designers/michel-ducaroy"
      },
      {
        "field": "materials",
        "claim": "Velvet or corduroy upholstery, rattan or cane, brass fixtures, shag rugs",
        "url": "https://blog.materialbank.com/1970s-inspired-design/"
      },
      {
        "field": "materials",
        "claim": "Plastic furniture and synthetic materials in the early decade; wood panelling",
        "url": "https://www.houzz.com.au/magazine/is-your-home-ready-for-a-1970s-revival-stsetivw-vs~44309097"
      },
      {
        "field": "motifs",
        "claim": "Potted plants like ferns and rubber trees",
        "url": "https://blog.materialbank.com/1970s-inspired-design/"
      },
      {
        "field": "motifs",
        "claim": "Victorian florals and pop art",
        "url": "https://www.houzz.com.au/magazine/is-your-home-ready-for-a-1970s-revival-stsetivw-vs~44309097"
      },
      {
        "field": "pieces[0]",
        "claim": "Togo, Michel Ducaroy, 1973, all-foam, quilted polyester covers",
        "url": "https://www.ligne-roset.com/us/designers/michel-ducaroy"
      },
      {
        "field": "pieces[1]",
        "claim": "Sacco by Gatti, Paolini and Teodoro, introduced 1968, made by Zanotta; aimed at hippie community",
        "url": "https://en.wikipedia.org/wiki/Bean_bag_chair"
      },
      {
        "field": "pieces[2]",
        "claim": "Lava lamp invented by Edward Craven Walker in 1963; associated with hippie culture",
        "url": "https://en.wikipedia.org/wiki/Lava_lamp"
      },
      {
        "field": "pieces[3]",
        "claim": "Paulin redecorated private apartments at the Élysée Palace for Pompidou in 1971",
        "url": "https://en.wikipedia.org/wiki/Pierre_Paulin"
      },
      {
        "field": "history[0]",
        "claim": "Sacco introduced 1968 by Zanotta",
        "url": "https://en.wikipedia.org/wiki/Bean_bag_chair"
      },
      {
        "field": "history[1]",
        "claim": "Élysée apartments 1971 for Pompidou",
        "url": "https://en.wikipedia.org/wiki/Pierre_Paulin"
      },
      {
        "field": "history[2]",
        "claim": "Sacco featured in a 1972 Museum of Modern Art exhibition in New York",
        "url": "https://en.wikipedia.org/wiki/Bean_bag_chair"
      },
      {
        "field": "history[3]",
        "claim": "Togo designed 1973",
        "url": "https://www.ligne-roset.com/us/designers/michel-ducaroy"
      },
      {
        "field": "history[4]",
        "claim": "Second half shaped by 1973 oil crisis, recession; return to wood, rattan, handicrafts",
        "url": "https://www.houzz.com.au/magazine/is-your-home-ready-for-a-1970s-revival-stsetivw-vs~44309097"
      },
      {
        "field": "history[5]",
        "claim": "Memphis Group founded in Milan in 1980 by Ettore Sottsass; colourful postmodern furniture",
        "url": "https://en.wikipedia.org/wiki/Memphis_Group"
      },
      {
        "field": "relatives[0]",
        "claim": "Miller House (Saarinen and Girard, 1958) an early widely publicised conversation pit; mid-century modern c.1945–1970",
        "url": "https://en.wikipedia.org/wiki/Conversation_pit"
      },
      {
        "field": "relatives[2]",
        "claim": "Shag inspired by traditional Scandinavian and Greek rugs combined with new synthetic fibres",
        "url": "https://en.wikipedia.org/wiki/Shag_(fabric)"
      },
      {
        "field": "relatives[3]",
        "claim": "Memphis founded 1980 in Milan",
        "url": "https://en.wikipedia.org/wiki/Memphis_Group"
      }
    ]
  },
  {
    "slug": "wabi-sabi",
    "name": "Wabi-sabi",
    "era": "Japanese aesthetic, 15th–16th-century roots",
    "start": null,
    "end": null,
    "summary": "A Japanese way of finding beauty in what is imperfect, impermanent and incomplete: rough, worn, natural and quiet.",
    "essay": [
      "Wabi-sabi is a Japanese aesthetic centred on accepting transience and imperfection. It draws on the Buddhist teaching of the three marks of existence. Wabi suggests a subdued, austere beauty, and sabi the patina that comes with age. The idea grew out of the tea ceremony in the 15th and 16th centuries. The Zen priest Murata Jukō replaced ornate Chinese tea wares with simple wooden and clay ones, and the tea master Sen no Rikyū carried the idea into the design of tea houses.",
      "Rikyū's Tai-an tea house, built in 1582 at Myōki-an temple in Yamazaki, Kyoto, has a floor of just two tatami mats. Tea rooms like it use plain, rustic materials, low ceilings, paper screens and an alcove for a scroll or a simple flower arrangement. Leonard Koren's 1994 book Wabi-Sabi for Artists, Designers, Poets & Philosophers brought the idea to many Western designers. In homes it shows up as handmade ceramics, natural linen, wood, stone and clay, and surfaces that carry the marks of use."
    ],
    "tells": [
      {
        "h": "Marks of age",
        "p": "Wood and stone show patina, wear and the marks of years of use."
      },
      {
        "h": "Visible repairs",
        "p": "Broken pottery is mended with gold-dusted lacquer, so the cracks stay on show."
      },
      {
        "h": "Handmade ceramics",
        "p": "Bowls and vases are hand-shaped and uneven, and often left unglazed."
      },
      {
        "h": "Rough and asymmetric",
        "p": "Rough, irregular surfaces and off-balance arrangements are preferred to smooth, matched ones."
      },
      {
        "h": "One thing on display",
        "p": "A single scroll or a simple flower arrangement gets an alcove to itself."
      },
      {
        "h": "Muted colour",
        "p": "Colour comes from the materials: soft greys, creams and earthy tones."
      }
    ],
    "materials": [
      "Natural wood",
      "Clay and unglazed pottery",
      "Stone",
      "Natural linen and wool",
      "Shikkui (Japanese lime plaster)",
      "Tatami",
      "Paper shōji screens"
    ],
    "motifs": [
      "Gold kintsugi seams",
      "A simple flower arrangement (chabana)",
      "Calligraphy scrolls",
      "Bare branches and foliage",
      "Ash-glaze runs"
    ],
    "palette": [
      {
        "name": "Clay plaster",
        "hex": "#c8b8a2"
      },
      {
        "name": "Washi cream",
        "hex": "#ece5d6"
      },
      {
        "name": "Ash grey",
        "hex": "#9a958c"
      },
      {
        "name": "Moss green",
        "hex": "#6f7356"
      },
      {
        "name": "Rust",
        "hex": "#9a5b3c"
      },
      {
        "name": "Charcoal",
        "hex": "#3a3734"
      },
      {
        "name": "Kintsugi gold",
        "hex": "#b8954a"
      }
    ],
    "relatives": [
      {
        "name": "Japandi",
        "text": "Blends wabi-sabi's acceptance of imperfection with Scandinavian comfort and clean lines."
      },
      {
        "name": "Minimalism",
        "text": "Both value simplicity, but wabi-sabi welcomes wear and irregularity that minimalism tends to smooth away."
      },
      {
        "name": "Scandinavian",
        "text": "Shares natural materials and calm rooms, but leans lighter and more polished."
      }
    ],
    "pieces": [
      {
        "name": "Kintsugi",
        "by": "",
        "year": "Late 15th century",
        "note": "Repair of broken pottery with lacquer and powdered gold.",
        "url": "https://en.wikipedia.org/wiki/Kintsugi"
      },
      {
        "name": "Raku ware tea bowls",
        "by": "Chōjirō, with Sen no Rikyū",
        "year": "16th century",
        "note": "Hand-shaped bowls for wabi-style tea.",
        "url": "https://en.wikipedia.org/wiki/Raku_ware"
      },
      {
        "name": "Tai-an tea house",
        "by": "Sen no Rikyū",
        "year": "1582",
        "note": "A two-tatami room, a National Treasure of Japan.",
        "url": "https://en.wikipedia.org/wiki/Tai-an"
      },
      {
        "name": "Wabi-Sabi for Artists, Designers, Poets & Philosophers",
        "by": "Leonard Koren",
        "year": "1994",
        "note": "The book that introduced the idea to many Western designers.",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      }
    ],
    "history": [
      {
        "y": "15th century",
        "t": "Murata Jukō brings simple wooden and clay wares into the tea ceremony."
      },
      {
        "y": "Late 15th century",
        "t": "Kintsugi, mending pottery with gold, likely emerges."
      },
      {
        "y": "16th century",
        "t": "Chōjirō and Sen no Rikyū create hand-shaped raku tea bowls."
      },
      {
        "y": "1582",
        "t": "Sen no Rikyū builds the Tai-an tea house."
      },
      {
        "y": "1994",
        "t": "Leonard Koren's book carries wabi-sabi into Western design."
      }
    ],
    "links": [
      {
        "label": "Photos on Pinterest",
        "url": "https://www.pinterest.com/search/pins/?q=wabi%20sabi%20interior"
      },
      {
        "label": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      }
    ],
    "room": {
      "scene": "Wabi-sabi"
    },
    "tile": {
      "bg": "#c8b8a2",
      "family": "Zen Old Mincho:wght@600",
      "css": "font-family: 'Zen Old Mincho', serif; font-weight: 600"
    },
    "sources": [
      {
        "field": "era",
        "claim": "The aesthetic emerged during the 15th–16th centuries through the tea ceremony",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "summary",
        "claim": "Beauty that is imperfect, impermanent and incomplete",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[0]",
        "claim": "Centred on the acceptance of transience and imperfection",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[0]",
        "claim": "Derived from the Buddhist three marks of existence",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[0]",
        "claim": "Wabi: subdued, austere beauty; sabi: rustic patina",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[0]",
        "claim": "Murata Jukō (1423–1502) introduced simple, rough wooden and clay instruments in place of ornate Chinese pieces",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[0]",
        "claim": "Sen no Rikyū (1522–1591) popularised wabi-sabi through teahouse design",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[1]",
        "claim": "Tai-an by Sen no Rikyū, 1582, at Myōki-an temple in Yamazaki, Kyoto; two tatami mats",
        "url": "https://en.wikipedia.org/wiki/Tai-an"
      },
      {
        "field": "essay[1]",
        "claim": "Chashitsu materials intentionally simple and rustic; shōji paper, tatami, low ceilings; tokonoma with scroll and chabana",
        "url": "https://en.wikipedia.org/wiki/Chashitsu"
      },
      {
        "field": "essay[1]",
        "claim": "Leonard Koren's 1994 book influenced Western understanding and interior design",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "essay[1]",
        "claim": "Interiors use natural wood, handmade items, natural linen and wool; wood, stone and clay; surfaces bearing marks of use; handmade ceramics",
        "url": "https://homesandgardens.com/interior-design/wabi-sabi-trend"
      },
      {
        "field": "tells[0]",
        "claim": "Weathered patina and wooden surfaces that bear the marks of use",
        "url": "https://homesandgardens.com/interior-design/wabi-sabi-trend"
      },
      {
        "field": "tells[1]",
        "claim": "Kintsugi mends breakage with urushi lacquer dusted or mixed with powdered gold, silver or platinum",
        "url": "https://en.wikipedia.org/wiki/Kintsugi"
      },
      {
        "field": "tells[2]",
        "claim": "Raku tea bowls are hand-shaped",
        "url": "https://en.wikipedia.org/wiki/Raku_ware"
      },
      {
        "field": "tells[2]",
        "claim": "Unglazed raw pottery as decorative objects",
        "url": "https://homesandgardens.com/interior-design/wabi-sabi-trend"
      },
      {
        "field": "tells[3]",
        "claim": "Characteristics include asymmetry, roughness, simplicity, economy, austerity, modesty, intimacy",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "tells[4]",
        "claim": "Tokonoma holds a scroll and perhaps a small, simple flower arrangement (chabana)",
        "url": "https://en.wikipedia.org/wiki/Chashitsu"
      },
      {
        "field": "tells[5]",
        "claim": "Muted colours",
        "url": "https://livingetc.com/ideas/wabi-sabi"
      },
      {
        "field": "tells[5]",
        "claim": "Stone grey, off-white and warm cream palettes",
        "url": "https://homesandgardens.com/interior-design/wabi-sabi-trend"
      },
      {
        "field": "materials",
        "claim": "Shikkui plaster mentioned as a natural, ageing material for wabi-sabi interiors",
        "url": "https://livingetc.com/ideas/wabi-sabi"
      },
      {
        "field": "materials",
        "claim": "Tatami floors and shōji paper in tea rooms",
        "url": "https://en.wikipedia.org/wiki/Chashitsu"
      },
      {
        "field": "motifs",
        "claim": "Large branch foliage and patina metals as decorative objects",
        "url": "https://homesandgardens.com/interior-design/wabi-sabi-trend"
      },
      {
        "field": "motifs",
        "claim": "Raku ware and unpredictable ash glazes embody wabi-sabi",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "pieces[0]",
        "claim": "Kintsugi likely emerged in the late 15th century; reflects wabi-sabi",
        "url": "https://en.wikipedia.org/wiki/Kintsugi"
      },
      {
        "field": "pieces[1]",
        "claim": "Raku ware emerged in the 16th century from Sen no Rikyū and potter Chōjirō; hand-shaped tea bowls for wabi tea",
        "url": "https://en.wikipedia.org/wiki/Raku_ware"
      },
      {
        "field": "pieces[2]",
        "claim": "Tai-an, 1582, Sen no Rikyū, two tatami mats, National Treasure",
        "url": "https://en.wikipedia.org/wiki/Tai-an"
      },
      {
        "field": "pieces[3]",
        "claim": "Leonard Koren, Wabi-Sabi for Artists, Designers, Poets & Philosophers, 1994",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "history[0]",
        "claim": "Murata Jukō (1423–1502) introduced simple wooden and clay instruments",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "history[1]",
        "claim": "Kintsugi likely emerged in the late 15th century",
        "url": "https://en.wikipedia.org/wiki/Kintsugi"
      },
      {
        "field": "history[2]",
        "claim": "Raku ware 16th century, Chōjirō and Rikyū",
        "url": "https://en.wikipedia.org/wiki/Raku_ware"
      },
      {
        "field": "history[3]",
        "claim": "Tai-an built 1582",
        "url": "https://en.wikipedia.org/wiki/Tai-an"
      },
      {
        "field": "history[4]",
        "claim": "Koren's 1994 book influenced Western design",
        "url": "https://en.wikipedia.org/wiki/Wabi-sabi"
      },
      {
        "field": "relatives[0]",
        "claim": "Japandi fuses Japanese and Scandinavian design, combining wabi-sabi with hygge; minimalism, clean lines, natural materials",
        "url": "https://www.thisoldhouse.com/design/japandi-style"
      }
    ]
  }
];
