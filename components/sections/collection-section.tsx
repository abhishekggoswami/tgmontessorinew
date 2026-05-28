"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ShoppingCart, Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeImage } from "@/components/fade-image";
import { ProductModal } from "@/components/product-modal";
import { useCart, type Product } from "@/context/cart-context";

const products: Product[] = [
  {
    id: 1,
    name: "Small Number Rods",
    description: "Small Number Rods introduce children to quantity and number sequencing using concrete wooden rods of varying lengths. Children learn counting and early arithmetic concepts visually and physically.",
    price: "₹3,199",
    priceNum: 3199,
    image: "/images/gallery-counting-bars.png",
    ageRange: "3 – 6 years",
    material: "Colored wooden rods",
    skills: ["Counting skills", "Number sequencing", "Quantity understanding", "Logical thinking", "Coordination", "Concentration"],
  },
  {
    id: 2,
    name: "Short Bead Stair Box",
    description: "The Short Bead Stair Box introduces children to multiplication through repeated addition and concrete bead quantities. Children combine bead bars to explore multiplication facts, number patterns, and skip counting in a hands-on Montessori way.",
    price: "₹2,499",
    priceNum: 2499,
    image: "/images/gallery-bead-cabinet.png",
    ageRange: "4 – 7 years",
    material: "Wooden box, colored wooden bead bars",
    skills: ["Multiplication concepts", "Skip counting", "Repeated addition", "Number sequencing", "Logical thinking", "Concentration"],
  },
  {
    id: 3,
    name: "Spindle Box",
    description: "The Spindle Box teaches number association and the concept of zero by allowing children to place spindle quantities into numbered compartments.",
    price: "₹2,349",
    priceNum: 2349,
    image: "/images/gallery-spindle-box.png",
    ageRange: "3 – 6 years",
    material: "Wooden box with wooden spindles",
    skills: ["Counting skills", "Number association", "Understanding zero", "Logical thinking", "Concentration"],
  },
  {
    id: 4,
    name: "Geometric Solids",
    description: "Geometric Solids introduce children to three-dimensional shapes through tactile and visual exploration.",
    price: "₹5,749",
    priceNum: 5749,
    image: "/images/gallery-geometric-solids.png",
    ageRange: "3 – 6 years",
    material: "Wooden geometric solids",
    skills: ["Shape recognition", "Spatial awareness", "Visual discrimination", "Sensorial development", "Logical thinking"],
  },
  {
    id: 5,
    name: "Rectangular Box",
    description: "The Rectangular Box helps children explore geometric relationships and shape construction through sensorial activities.",
    price: "₹1,849",
    priceNum: 1849,
    image: "/images/gallery-triangles.png",
    ageRange: "4 – 7 years",
    material: "Wooden geometric box",
    skills: ["Geometry understanding", "Spatial reasoning", "Problem solving", "Logical thinking", "Concentration"],
  },
  {
    id: 6,
    name: "Pink Cubes",
    description: "Pink Cubes help children understand dimension differences through visual and tactile exploration of cube sizes.",
    price: "₹3,449",
    priceNum: 3449,
    image: "/images/gallery-pink-tower.png",
    ageRange: "3 – 6 years",
    material: "Wooden pink cubes",
    skills: ["Visual discrimination", "Dimension awareness", "Fine motor skills", "Concentration", "Sensorial development"],
  },
  {
    id: 7,
    name: "Broad Stairs",
    description: "Broad Stairs help children understand dimension variations through comparison of prism thickness and size relationships.",
    price: "₹5,749",
    priceNum: 5749,
    image: "/images/gallery-brown-stair.png",
    ageRange: "3 – 6 years",
    material: "Wooden prisms",
    skills: ["Visual discrimination", "Dimension understanding", "Spatial awareness", "Concentration", "Sensorial refinement"],
  },
  {
    id: 8,
    name: "Alphabet LMA Box",
    description: "The Alphabet LMA Box supports language development through letter recognition, word formation, and phonetic activities.",
    price: "₹5,249",
    priceNum: 5249,
    image: "/images/gallery-movable-alphabet.png",
    ageRange: "3 – 6 years",
    material: "Wooden box with alphabet pieces",
    skills: ["Language development", "Letter recognition", "Word building", "Fine motor skills", "Phonetic awareness"],
  },
  {
    id: 9,
    name: "Sequin Board B",
    description: "Sequin Board B introduces children to skip counting and number sequences, supporting early multiplication concepts.",
    price: "₹2,249",
    priceNum: 2249,
    image: "/images/gallery-number-cards.png",
    ageRange: "4 – 7 years",
    material: "Wooden board with bead chains",
    skills: ["Skip counting", "Number sequencing", "Multiplication readiness", "Logical thinking", "Concentration"],
  },
  {
    id: 10,
    name: "Knobless Cylinder (4 Blocks)",
    description: "Knobless Cylinders refine visual discrimination by helping children compare dimensions such as height, width, and size relationships.",
    price: "₹5,449",
    priceNum: 5449,
    image: "/images/gallery-color-tablets.png",
    ageRange: "3 – 6 years",
    material: "Colored wooden cylinders",
    skills: ["Visual discrimination", "Fine motor skills", "Spatial awareness", "Problem solving", "Concentration"],
  },
  {
    id: 11,
    name: "Knobbed Cylinder (4 Blocks)",
    description: "Knobbed Cylinders refine visual discrimination and pincer grip development by helping children compare cylinder dimensions.",
    price: "₹10,989",
    priceNum: 10989,
    image: "/images/gallery-cylinder-blocks.png",
    ageRange: "3 – 6 years",
    material: "Wooden cylinder blocks",
    skills: ["Fine motor skills", "Visual discrimination", "Hand-eye coordination", "Concentration", "Problem solving"],
  },
  {
    id: 12,
    name: "Snake Game",
    description: "The Snake Game introduces addition and multiplication concepts through colorful bead chains and interactive mathematical exploration.",
    price: "₹2,099",
    priceNum: 2099,
    image: "/images/gallery-bead-chains.png",
    ageRange: "4 – 7 years",
    material: "Colored bead bars, wooden box",
    skills: ["Addition concepts", "Multiplication readiness", "Skip counting", "Logical thinking", "Concentration"],
  },
  {
    id: 13,
    name: "Trinomial Cube",
    description: "The Trinomial Cube introduces children to algebraic concepts through a sensorial puzzle involving colored cubes and prisms.",
    price: "₹4,749",
    priceNum: 4749,
    image: "/images/gallery-binomial-cube.png",
    ageRange: "4 – 7 years",
    material: "Wooden box with colored blocks",
    skills: ["Spatial reasoning", "Problem solving", "Logical thinking", "Algebraic preparation", "Concentration"],
  },
  {
    id: 14,
    name: "Triangular Box",
    description: "The Triangular Box helps children explore geometric relationships and construct shapes using triangular pieces.",
    price: "₹1,849",
    priceNum: 1849,
    image: "/images/gallery-triangle-box.png",
    ageRange: "4 – 7 years",
    material: "Wooden geometric box",
    skills: ["Geometry understanding", "Spatial awareness", "Problem solving", "Logical thinking", "Concentration"],
  },
  {
    id: 15,
    name: "Sandpaper Letters (Capital)",
    description: "Sandpaper Letters introduce uppercase letter formation and phonetic awareness through tactile tracing activities.",
    price: "₹2,249",
    priceNum: 2249,
    image: "/images/gallery-alphabet-cards.png",
    ageRange: "3 – 6 years",
    material: "Wooden boards with sandpaper letters",
    skills: ["Letter recognition", "Writing readiness", "Fine motor skills", "Language development", "Phonetic awareness"],
  },
  {
    id: 16,
    name: "Counting Through Quantities",
    description: "This material helps children understand quantities and counting through concrete hands-on activities and number association exercises.",
    price: "₹2,349",
    priceNum: 2349,
    image: "/images/gallery-golden-bead.png",
    ageRange: "3 – 6 years",
    material: "Wooden learning materials and counters",
    skills: ["Counting skills", "Number recognition", "Logical thinking", "Concentration", "Quantity understanding"],
  },
  {
    id: 17,
    name: "Color Tablet Box III",
    description: "A staircase-style wooden box holding 63 colour tablets in 9 hues graded from darkest to lightest. Children arrange shades in sequence, developing the finest level of colour discrimination in the Montessori colour series.",
    price: "₹2,999",
    priceNum: 2999,
    image: "/images/gallery-color-tablet-box3.png",
    ageRange: "4 – 7 years",
    material: "Solid wood box, painted papered tablets",
    skills: ["Colour grading", "Visual refinement", "Concentration", "Sensorial development"],
  },
  {
    id: 18,
    name: "Color Box 3 (Tertiary Colors)",
    description: "Color Box III helps children refine color grading and identify tertiary shades through matching and sequencing activities.",
    price: "Price on request",
    priceNum: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_eak6kteak6kteak6-TeLkl3GRQfwr512Js5Il04J0T0blO9.png",
    ageRange: "3 – 6 years",
    material: "Wooden box with color tablets",
    skills: ["Color discrimination", "Visual perception", "Concentration", "Sequencing", "Sensorial development"],
  },
  {
    id: 19,
    name: "Cards and Counters",
    description: "Cards and Counters introduce children to odd and even numbers while reinforcing counting and number association through hands-on activities.",
    price: "₹899",
    priceNum: 899,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b56lzsb56lzsb56l-1gLe4x1omjnvQsrtys8UbJ2RgT1dg4.png",
    ageRange: "3 – 6 years",
    material: "Wooden counters, printed number cards",
    skills: ["Counting skills", "Odd and even recognition", "Number association", "Logical thinking", "Concentration"],
  },
  {
    id: 20,
    name: "Rectangular Blue Box",
    description: "The Rectangular Blue Box introduces geometric relationships and spatial understanding through constructive triangle activities.",
    price: "₹5,799",
    priceNum: 5799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4w64134w64134w64-iTN6zIr11QIe3wmGIQ5H8VV7bo816H.png",
    ageRange: "4 – 7 years",
    material: "Wooden box with geometric pieces",
    skills: ["Spatial awareness", "Logical thinking", "Geometry concepts", "Problem solving", "Concentration"],
  },
  {
    id: 21,
    name: "Leaf Cabinet",
    description: "The Leaf Cabinet helps children explore and classify different leaf shapes. It supports botany studies and develops observation and visual discrimination skills.",
    price: "₹9,799",
    priceNum: 9799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_1poi0o1poi0o1poi-w80ptRIG6YyHd5vuurV9ReUtkHNmit.png",
    ageRange: "3 – 6 years",
    material: "Wooden cabinet with botanical leaf insets",
    skills: ["Botanical awareness", "Visual discrimination", "Classification skills", "Observation", "Concentration"],
  },
  {
    id: 22,
    name: "Golden Bead Hundred Square Tray",
    description: "A blue-rimmed tray holding golden bead hundred-squares representing the decimal place value of 100. Part of the Montessori Golden Bead material — children hold one hundred in their hands before it ever becomes an abstract figure on paper.",
    price: "₹3,899",
    priceNum: 3899,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b3qsz5b3qsz5b3qs-VHtFi97BD0cXpWdsZgmgSPDo2PMvQt.png",
    ageRange: "5 – 9 years",
    material: "Plastic tray, gold-coloured bead squares on wire",
    skills: ["Decimal system", "Place value", "Arithmetic", "Abstract thinking"],
  },
  {
    id: 23,
    name: "Movable Alphabet — Oak Tray",
    description: "A light oak tray holding pink and blue letter tiles — consonants in pink, vowels in blue. Children compose words and sentences before formal writing begins, building phonetic awareness and spelling confidence through independent exploration.",
    price: "₹2,599",
    priceNum: 2599,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_66lz8m66lz8m66lz-JZXLPS2lkYCSYlnBtYCDpjecpwNJ48.png",
    ageRange: "4 – 7 years",
    material: "Solid oak tray, painted wooden letter tiles",
    skills: ["Phonics", "Spelling", "Pre-writing", "Language development"],
  },
  {
    id: 24,
    name: "Montessori Brass Bell",
    description: "A polished brass bell with a red lacquered wooden handle used in Montessori music and silence activities. Children ring the bell to explore sound, pitch, and vibration — or place it in a silence game to practise self-regulation and mindful listening.",
    price: "₹1,299",
    priceNum: 1299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_9x14ko9x14ko9x14-M4cWFx20BXtrDeoABqKHvC3RD2Huer.png",
    ageRange: "3 – 8 years",
    material: "Polished brass bell, lacquered hardwood handle",
    skills: ["Sound discrimination", "Music awareness", "Self-regulation", "Sensorial exploration"],
  },
  {
    id: 25,
    name: "Montessori Clock",
    description: "The Montessori Clock introduces children to reading time through movable hour and minute hands and hands-on clock activities.",
    price: "₹789",
    priceNum: 789,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4yk6w34yk6w34yk6-8J4OycVEQQtuYLMd9zRj58DhmMXsIi.png",
    ageRange: "4 – 7 years",
    material: "Wooden learning clock",
    skills: ["Time recognition", "Number understanding", "Logical thinking", "Concentration", "Practical math skills"],
  },
  {
    id: 26,
    name: "Bead Chain Storage Box",
    description: "A dark walnut lidded box holding a full set of coloured glass bead chains. Keeps the chains organised and tangle-free on the shelf while doubling as a sensorial object — children open, handle, and return the chains independently as part of the cycle of activity.",
    price: "₹2,199",
    priceNum: 2199,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_e19k7we19k7we19k-46PG5uW8XEOKw0z3qd27r0n5ORbeOD.png",
    ageRange: "4 – 9 years",
    material: "Solid walnut box with lid, glass bead chains on wire",
    skills: ["Organisation", "Skip counting", "Fine motor", "Independence"],
  },
  {
    id: 27,
    name: "World Puzzle Map",
    description: "A large blue wooden puzzle board featuring colour-coded continent pieces fitted with wooden pin knobs for easy lifting. Children name and replace each continent, building world geography awareness and map-reading skills through direct hands-on exploration.",
    price: "₹3,499",
    priceNum: 3499,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_cm0vq8cm0vq8cm0v-DTHKq9fU43KJ5jDUFhixCExO7I3JDt.png",
    ageRange: "4 – 9 years",
    material: "Solid wood board, painted wooden continent pieces, pin knobs",
    skills: ["Geography", "Map reading", "Fine motor", "Cultural awareness"],
  },
  {
    id: 28,
    name: "Knobless Cylinders — Red & Purple Set",
    description: "Two matching walnut boxes each holding a set of graduated wooden cylinders — one in deep red, one in purple. Children stack, order, and combine both sets to build visual discrimination of size while exploring abstract patterns that bridge sensorial and mathematical thinking.",
    price: "₹3,799",
    priceNum: 3799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_o4tnqlo4tnqlo4tn-nwYgkKW7xvEixvHi0CFv0rPj27XgDi.png",
    ageRange: "3 – 7 years",
    material: "Solid walnut boxes, lacquered hardwood cylinders",
    skills: ["Size grading", "Visual discrimination", "Pattern making", "Sensorial development"],
  },
  {
    id: 29,
    name: "Practical Life Materials",
    description: "Practical Life Materials help children develop independence and everyday life skills through purposeful activities such as pouring, spooning, buttoning, and cleaning. This includes all sorts of practical life materials available.",
    price: "Price on request",
    priceNum: 0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mvj199mvj199mvj1-P9xPsrkpDzX0kh0uFAQK2EUS57Ag6F.png",
    ageRange: "2 – 6 years",
    material: "Wood, metal, fabric, child-safe accessories",
    skills: ["Independence", "Fine motor skills", "Concentration", "Coordination", "Care of environment", "Practical life skills"],
  },
  {
    id: 30,
    name: "Geometric Shape Strip Board",
    description: "A long pink painted wooden strip holding five blue inset shapes — oval, triangle, square, rhombus, and rectangle — each slotted into its matching recess. Children remove, name, and replace each shape, learning form recognition and geometric vocabulary through direct tactile experience.",
    price: "₹1,299",
    priceNum: 1299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_nwfrtmnwfrtmnwfr-E4EUMu9mdNhHedgGK9QCWHJEgUkVXz.png",
    ageRange: "3 – 6 years",
    material: "Painted hardwood board, painted wooden inset pieces",
    skills: ["Shape recognition", "Geometry", "Fine motor", "Vocabulary"],
  },
  {
    id: 31,
    name: "Small Number Rods",
    description: "Small Number Rods introduce children to quantity and number sequencing using concrete wooden rods of varying lengths. Children learn counting and early arithmetic concepts visually and physically.",
    price: "₹3,199",
    priceNum: 3199,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mwtfdzmwtfdzmwtf-zj8F618wkfqAwzRFzmWtLtsVS5VBtd.png",
    ageRange: "3 – 6 years",
    material: "Colored wooden rods",
    skills: ["Counting skills", "Number sequencing", "Quantity understanding", "Logical thinking", "Coordination", "Concentration"],
  },
  {
    id: 32,
    name: "Smelling Bottles",
    description: "Smelling Bottles refine a child's sense of smell by encouraging identification and matching of different scents. This sensorial activity develops sensory awareness and concentration.",
    price: "₹1,899",
    priceNum: 1899,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_jxjnltjxjnltjxjn-ChgqQibaRDQEGNlvLTTsfJv7LjvIU3.png",
    ageRange: "3 – 6 years",
    material: "Wooden box, scent bottles",
    skills: ["Olfactory discrimination", "Sensory development", "Memory skills", "Concentration", "Observation skills"],
  },
  {
    id: 33,
    name: "Large Hexagonal Box",
    description: "The Large Hexagonal Box helps children explore advanced geometric patterns and shape relationships through constructive activities.",
    price: "₹1,849",
    priceNum: 1849,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_s1s5tfs1s5tfs1s5-HWeJIgPh99lVxXoyt9aqzKgmzrxcBk.png",
    ageRange: "4 – 7 years",
    material: "Wooden box with geometric triangle pieces",
    skills: ["Spatial awareness", "Pattern recognition", "Logical thinking", "Geometry concepts", "Concentration"],
  },
  {
    id: 34,
    name: "Baric Tablets",
    description: "Baric Tablets help children differentiate weights through tactile exploration, refining the baric sense and sensory perception.",
    price: "₹2,949",
    priceNum: 2949,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_thcx49thcx49thcx-nezysJzIPig7IcN7RhvaTxRbfHAtDQ.png",
    ageRange: "3 – 6 years",
    material: "Wooden tablets of varying weights",
    skills: ["Weight discrimination", "Sensorial development", "Concentration", "Observation skills", "Memory development"],
  },
  {
    id: 35,
    name: "Small Movable Alphabet Tray",
    description: "A walnut grid tray with 24 individual compartments each holding yellow plastic letter tiles for the full alphabet. Children compose words and short sentences at their own pace, separating the mechanical effort of writing from the intellectual work of spelling and building early literacy.",
    price: "₹2,799",
    priceNum: 2799,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_sflzn1sflzn1sflz-BhBOWKGL8xa8HcSYhxnCrHc0hb4K0y.png",
    ageRange: "4 – 7 years",
    material: "Solid walnut tray, yellow plastic letter tiles",
    skills: ["Phonics", "Spelling", "Word building", "Pre-writing"],
  },
  {
    id: 36,
    name: "Thermic Tablets",
    description: "Thermic Tablets help children identify temperature differences through touch, refining thermal sensory perception.",
    price: "₹1,449",
    priceNum: 1449,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_k7ro8qk7ro8qk7ro-CB9eNKhkMGXs7b7Q6ClXYFR61FiVem.png",
    ageRange: "3 – 6 years",
    material: "Tablets made from different materials",
    skills: ["Thermal discrimination", "Sensorial refinement", "Observation skills", "Concentration", "Sensory awareness"],
  },
  {
    id: 37,
    name: "Presentation Tray",
    description: "The Presentation Tray is used to organize and present Montessori activities neatly. It helps children carry materials independently and encourages order, responsibility, and care of the environment.",
    price: "₹2,299",
    priceNum: 2299,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ke95h6ke95h6ke95-WGPX4G5i0D86kl3yXoEuV9VVGQzdE3.png",
    ageRange: "2 – 6 years",
    material: "Wooden tray with smooth finish",
    skills: ["Independence", "Coordination", "Orderliness", "Practical life skills", "Concentration", "Responsibility"],
  },
  {
    id: 38,
    name: "Chalkboard Writing Box",
    description: "A solid walnut hinged box opening to reveal a dark slate chalkboard panel alongside an open storage well. Children trace letters and numbers directly onto the slate surface, practising pre-writing strokes without the pressure of permanence — building confidence and muscle memory before transitioning to paper.",
    price: "₹1,699",
    priceNum: 1699,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_xwvo26xwvo26xwvo-BhQPgph5CgPFsxgK28rtlkdILSZ3BT.png",
    ageRange: "3 – 6 years",
    material: "Solid walnut hinged box, dark slate chalkboard panel",
    skills: ["Pre-writing", "Letter tracing", "Fine motor", "Hand control"],
  },
];

const PRODUCTS_PER_PAGE = 8;

export function CollectionSection() {
  const { setIsCartOpen, totalItems } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  // Search state
  const [query, setQuery] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = products.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const suggestions = query.trim().length > 0
    ? products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 6)
    : [];

  function openProduct(product: Product) {
    setSelectedProduct(product);
    setModalOpen(true);
  }

  function selectSuggestion(product: Product) {
    setQuery("");
    setSuggestionsOpen(false);
    setActiveIndex(-1);
    openProduct(product);
  }

  function goToPage(page: number) {
    setCurrentPage(page);
    // Scroll back to section top smoothly
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!suggestionsOpen || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = activeIndex >= 0 ? suggestions[activeIndex] : suggestions[0];
      if (target) selectSuggestion(target);
    } else if (e.key === "Escape") {
      setSuggestionsOpen(false);
      setActiveIndex(-1);
    }
  }

  const handleOutsideClick = useCallback((e: MouseEvent) => {
    if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
      setSuggestionsOpen(false);
      setActiveIndex(-1);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [handleOutsideClick]);

  return (
    <section ref={sectionRef} id="accessories" className="bg-background/88 px-6 py-20 md:px-12 lg:px-20 overflow-hidden">
      {/* Section header */}
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Featured Collections
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/75 font-serif">
            Handcrafted Montessori materials — built for discovery, designed for little hands.
          </p>
        </div>

        {/* Cart button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-secondary"
          aria-label="Open cart"
        >
          <ShoppingCart size={16} />
          <span className="hidden sm:inline">Cart</span>
          {totalItems > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Search bar */}
      <div ref={searchRef} className="relative mb-10 w-full max-w-xl">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-sm transition-all focus-within:border-foreground/30 focus-within:ring-2 focus-within:ring-foreground/10">
          <Search size={16} className="shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Search products, skills…"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            onChange={(e) => {
              setQuery(e.target.value);
              setSuggestionsOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => query.trim().length > 0 && setSuggestionsOpen(true)}
            onKeyDown={handleKeyDown}
            aria-label="Search products"
            aria-autocomplete="list"
            aria-expanded={suggestionsOpen && suggestions.length > 0}
          />
          {query.length > 0 && (
            <button
              onClick={() => { setQuery(""); setSuggestionsOpen(false); inputRef.current?.focus(); }}
              className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Suggestions dropdown */}
        {suggestionsOpen && suggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-border bg-background shadow-xl">
            <ul role="listbox" className="divide-y divide-border">
              {suggestions.map((product, i) => (
                <li
                  key={product.id}
                  role="option"
                  aria-selected={i === activeIndex}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => selectSuggestion(product)}
                  className={`flex cursor-pointer items-center gap-4 px-4 py-3 transition-colors ${
                    i === activeIndex ? "bg-secondary" : "hover:bg-secondary/60"
                  }`}
                >
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-secondary">
                    <FadeImage src={product.image} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-foreground/70 font-serif">{product.ageRange}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-foreground">{product.price}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border bg-secondary/40 px-4 py-2">
              <p className="text-sm text-foreground/70 font-serif">
                Press{" "}
                <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px]">Enter</kbd>
                {" "}to open first result &nbsp;��&nbsp;{" "}
                <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px]">↑↓</kbd>
                {" "}to navigate
              </p>
            </div>
          </div>
        )}

        {suggestionsOpen && query.trim().length > 0 && suggestions.length === 0 && (
          <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-2xl border border-border bg-background px-4 py-5 text-center shadow-xl">
            <p className="text-sm text-foreground/70 font-serif">No products found for &ldquo;{query}&rdquo;</p>
          </div>
        )}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
        {paginatedProducts.map((product) => (
          <button
            key={product.id}
            onClick={() => openProduct(product)}
            className="group flex flex-col text-left"
            aria-label={`View details for ${product.name}`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-secondary">
              <FadeImage
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle dark veil on hover */}
              <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/15" />

              {/* Plus button — bottom-right corner, covers watermark */}
              <div
                className="absolute bottom-2.5 right-2.5 flex size-8 md:size-12 items-center justify-center rounded-full border-2 border-white/90 bg-black/25 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#c8873a] group-hover:bg-[#c8873a] group-hover:shadow-[0_6px_24px_rgba(200,135,58,0.55)]"
                aria-hidden="true"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:rotate-90"
                >
                  <line x1="8" y1="1" x2="8" y2="15" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="1" y1="8" x2="15" y2="8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold leading-snug text-foreground">
                  {product.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-foreground/65 font-serif">
                  {product.description}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-foreground">{product.price}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-14 border-t border-border pt-8">
        {/* Count info */}
        <p className="text-xs text-muted-foreground mb-4">
          Showing{" "}
          <span className="font-medium text-foreground">
            {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}–{Math.min(currentPage * PRODUCTS_PER_PAGE, products.length)}
          </span>{" "}
          of{" "}
          <span className="font-medium text-foreground">{products.length}</span> products
        </p>

        {/* Prev / page numbers / next */}
        <div className="flex items-center gap-1 flex-wrap">
          {/* Prev */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex size-9 items-center justify-center rounded-full border border-border text-sm text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Previous page"
          >
            <ChevronLeft size={15} />
          </button>

          {/* Page numbers — show smart range on mobile */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            // On small screens only show: first, last, current and immediate neighbours
            const isEdge    = page === 1 || page === totalPages;
            const isNear    = Math.abs(page - currentPage) <= 1;
            const showAlways = isEdge || isNear;
            return (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`flex size-9 items-center justify-center rounded-full text-sm font-medium transition-colors
                  ${page === currentPage
                    ? "bg-foreground text-background"
                    : "border border-border text-foreground hover:bg-secondary"}
                  ${!showAlways ? "hidden sm:flex" : "flex"}
                `}
                aria-label={`Page ${page}`}
                aria-current={page === currentPage ? "page" : undefined}
              >
                {page}
              </button>
            );
          })}

          {/* Next */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex size-9 items-center justify-center rounded-full border border-border text-sm text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Next page"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Product detail modal */}
      <ProductModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
