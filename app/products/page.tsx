"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X, ChevronDown } from "lucide-react";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { ProductModal } from "@/components/product-modal";
import { FadeImage } from "@/components/fade-image";
import { useCart, type Product } from "@/context/cart-context";
import { ChildGlowEffect } from "@/components/child-glow-effect";
import { HeroSlider } from "@/components/hero-slider";

/* ─── Scroll animation hook ─────────────────────────────────── */
function useInView(threshold = 0.01) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── Products data ──────────────────────────────────────────── */
const ALL_PRODUCTS: Product[] = [
  { id: 1,  name: "Small Number Rods",               description: "Small Number Rods introduce children to quantity and number sequencing using concrete wooden rods of varying lengths. Children learn counting and early arithmetic concepts visually and physically.", price: "₹3,199", priceNum: 3199, image: "/images/gallery-counting-bars.png",              ageRange: "3 – 6 years", material: "Colored wooden rods",                         skills: ["Counting skills", "Number sequencing", "Quantity understanding", "Logical thinking", "Coordination", "Concentration"] },
  { id: 2,  name: "Short Bead Stair Box",            description: "The Short Bead Stair Box introduces children to multiplication through repeated addition and concrete bead quantities. Children combine bead bars to explore multiplication facts, number patterns, and skip counting in a hands-on Montessori way.", price: "₹2,499", priceNum: 2499, image: "/images/gallery-bead-cabinet.png",              ageRange: "4 – 7 years", material: "Wooden box, colored wooden bead bars",         skills: ["Multiplication concepts", "Skip counting", "Repeated addition", "Number sequencing", "Logical thinking", "Concentration"] },
  { id: 3,  name: "Spindle Box",                    description: "The Spindle Box teaches number association and the concept of zero by allowing children to place spindle quantities into numbered compartments.",              price: "₹2,349", priceNum: 2349, image: "/images/gallery-spindle-box.png",              ageRange: "3 – 6 years", material: "Wooden box with wooden spindles",              skills: ["Counting skills", "Number association", "Understanding zero", "Logical thinking", "Concentration"] },
  { id: 4,  name: "Geometric Solids",               description: "Geometric Solids introduce children to three-dimensional shapes through tactile and visual exploration.",                                                      price: "₹5,749", priceNum: 5749, image: "/images/gallery-geometric-solids.png",          ageRange: "3 – 6 years", material: "Wooden geometric solids",                    skills: ["Shape recognition", "Spatial awareness", "Visual discrimination", "Sensorial development", "Logical thinking"] },
  { id: 5,  name: "Rectangular Box",                description: "The Rectangular Box helps children explore geometric relationships and shape construction through sensorial activities.",                                       price: "₹1,849", priceNum: 1849, image: "/images/gallery-triangles.png",              ageRange: "4 – 7 years", material: "Wooden geometric box",                        skills: ["Geometry understanding", "Spatial reasoning", "Problem solving", "Logical thinking", "Concentration"] },
  { id: 6,  name: "Pink Cubes",                     description: "Pink Cubes help children understand dimension differences through visual and tactile exploration of cube sizes.",                                               price: "₹3,449", priceNum: 3449, image: "/images/gallery-pink-tower.png",             ageRange: "3 – 6 years", material: "Wooden pink cubes",                           skills: ["Visual discrimination", "Dimension awareness", "Fine motor skills", "Concentration", "Sensorial development"] },
  { id: 7,  name: "Broad Stairs",                   description: "Broad Stairs help children understand dimension variations through comparison of prism thickness and size relationships.",                                      price: "₹5,749", priceNum: 5749, image: "/images/gallery-brown-stair.png",            ageRange: "3 – 6 years", material: "Wooden prisms",                               skills: ["Visual discrimination", "Dimension understanding", "Spatial awareness", "Concentration", "Sensorial refinement"] },
  { id: 8,  name: "Alphabet LMA Box",               description: "The Alphabet LMA Box supports language development through letter recognition, word formation, and phonetic activities.",                                       price: "₹5,249", priceNum: 5249, image: "/images/gallery-movable-alphabet.png",       ageRange: "3 – 6 years", material: "Wooden box with alphabet pieces",             skills: ["Language development", "Letter recognition", "Word building", "Fine motor skills", "Phonetic awareness"] },
  { id: 9,  name: "Sequin Board B",                  description: "Sequin Board B introduces children to skip counting and number sequences, supporting early multiplication concepts.",                               price: "₹2,249", priceNum: 2249, image: "/images/gallery-number-cards.png",           ageRange: "4 – 7 years", material: "Wooden board with bead chains",              skills: ["Skip counting", "Number sequencing", "Multiplication readiness", "Logical thinking", "Concentration"] },
  { id: 10, name: "Knobless Cylinder (4 Blocks)",   description: "Knobless Cylinders refine visual discrimination by helping children compare dimensions such as height, width, and size relationships.",                     price: "₹5,449", priceNum: 5449, image: "/images/gallery-color-tablets.png",          ageRange: "3 – 6 years", material: "Colored wooden cylinders",                   skills: ["Visual discrimination", "Fine motor skills", "Spatial awareness", "Problem solving", "Concentration"] },
  { id: 11, name: "Knobbed Cylinder (4 Blocks)",    description: "Knobbed Cylinders refine visual discrimination and pincer grip development by helping children compare cylinder dimensions.",                               price: "₹10,989", priceNum: 10989, image: "/images/gallery-cylinder-blocks.png",      ageRange: "3 – 6 years", material: "Wooden cylinder blocks",                     skills: ["Fine motor skills", "Visual discrimination", "Hand-eye coordination", "Concentration", "Problem solving"] },
  { id: 12, name: "Snake Game",                     description: "The Snake Game introduces addition and multiplication concepts through colorful bead chains and interactive mathematical exploration.",                       price: "₹2,099", priceNum: 2099, image: "/images/gallery-bead-chains.png",           ageRange: "4 – 7 years", material: "Colored bead bars, wooden box",               skills: ["Addition concepts", "Multiplication readiness", "Skip counting", "Logical thinking", "Concentration"] },
  { id: 13, name: "Trinomial Cube",                 description: "The Trinomial Cube introduces children to algebraic concepts through a sensorial puzzle involving colored cubes and prisms.",                               price: "₹4,749", priceNum: 4749, image: "/images/gallery-binomial-cube.png",         ageRange: "4 – 7 years", material: "Wooden box with colored blocks",              skills: ["Spatial reasoning", "Problem solving", "Logical thinking", "Algebraic preparation", "Concentration"] },
  { id: 14, name: "Triangular Box",                 description: "The Triangular Box helps children explore geometric relationships and construct shapes using triangular pieces.",                                             price: "₹1,849", priceNum: 1849, image: "/images/gallery-triangle-box.png",          ageRange: "4 – 7 years", material: "Wooden geometric box",                       skills: ["Geometry understanding", "Spatial awareness", "Problem solving", "Logical thinking", "Concentration"] },
  { id: 15, name: "Sandpaper Letters (Capital)",    description: "Sandpaper Letters introduce uppercase letter formation and phonetic awareness through tactile tracing activities.",                                          price: "₹2,249", priceNum: 2249, image: "/images/gallery-alphabet-cards.png",        ageRange: "3 – 6 years", material: "Wooden boards with sandpaper letters",        skills: ["Letter recognition", "Writing readiness", "Fine motor skills", "Language development", "Phonetic awareness"] },
  { id: 16, name: "Counting Through Quantities",    description: "This material helps children understand quantities and counting through concrete hands-on activities and number association exercises.",                     price: "₹2,349", priceNum: 2349, image: "/images/gallery-golden-bead.png",          ageRange: "3 – 6 years", material: "Wooden learning materials and counters",      skills: ["Counting skills", "Number recognition", "Logical thinking", "Concentration", "Quantity understanding"] },
  { id: 17, name: "Color Tablet Box III",           description: "A staircase-style wooden box holding 63 colour tablets in 9 hues graded from darkest to lightest.",                                                           price: "₹2,999", priceNum: 2999, image: "/images/gallery-color-tablet-box3.png",    ageRange: "4 – 7 years", material: "Solid wood box, painted papered tablets",    skills: ["Colour grading", "Visual refinement", "Concentration", "Sensorial development"] },
  { id: 18, name: "Color Box 3 (Tertiary Colors)",  description: "Color Box III helps children refine color grading and identify tertiary shades through matching and sequencing activities.",                              price: "Price on request", priceNum: 0, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_eak6kteak6kteak6-TeLkl3GRQfwr512Js5Il04J0T0blO9.png", ageRange: "3 – 6 years", material: "Wooden box with color tablets", skills: ["Color discrimination", "Visual perception", "Concentration", "Sequencing", "Sensorial development"] },
  { id: 19, name: "Cards and Counters",             description: "Cards and Counters introduce children to odd and even numbers while reinforcing counting and number association through hands-on activities.",                price: "₹899",   priceNum: 899,  image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b56lzsb56lzsb56l-1gLe4x1omjnvQsrtys8UbJ2RgT1dg4.png", ageRange: "3 – 6 years", material: "Wooden counters, printed number cards", skills: ["Counting skills", "Odd and even recognition", "Number association", "Logical thinking", "Concentration"] },
  { id: 20, name: "Rectangular Blue Box",           description: "The Rectangular Blue Box introduces geometric relationships and spatial understanding through constructive triangle activities.",                              price: "₹5,799", priceNum: 5799, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4w64134w64134w64-iTN6zIr11QIe3wmGIQ5H8VV7bo816H.png", ageRange: "4 – 7 years", material: "Wooden box with geometric pieces", skills: ["Spatial awareness", "Logical thinking", "Geometry concepts", "Problem solving", "Concentration"] },
  { id: 21, name: "Leaf Cabinet",                   description: "The Leaf Cabinet helps children explore and classify different leaf shapes. It supports botany studies and develops observation and visual discrimination skills.", price: "₹9,799", priceNum: 9799, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_1poi0o1poi0o1poi-w80ptRIG6YyHd5vuurV9ReUtkHNmit.png", ageRange: "3 – 6 years", material: "Wooden cabinet with botanical leaf insets", skills: ["Botanical awareness", "Visual discrimination", "Classification skills", "Observation", "Concentration"] },
  { id: 22, name: "Golden Bead Hundred Square",     description: "A blue-rimmed tray holding golden bead hundred-squares representing the decimal place value of 100.",                                                         price: "₹3,899", priceNum: 3899, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b3qsz5b3qsz5b3qs-VHtFi97BD0cXpWdsZgmgSPDo2PMvQt.png", ageRange: "5 – 9 years", material: "Plastic tray, gold-coloured bead squares on wire", skills: ["Decimal system", "Place value", "Arithmetic", "Abstract thinking"] },
  { id: 23, name: "Movable Alphabet — Oak Tray",    description: "A light oak tray holding pink and blue letter tiles — consonants in pink, vowels in blue.",                                                                   price: "₹2,599", priceNum: 2599, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_66lz8m66lz8m66lz-JZXLPS2lkYCSYlnBtYCDpjecpwNJ48.png", ageRange: "4 – 7 years", material: "Solid oak tray, painted wooden letter tiles", skills: ["Phonics", "Spelling", "Pre-writing", "Language development"] },
  { id: 24, name: "Montessori Brass Bell",          description: "A polished brass bell with a red lacquered wooden handle used in Montessori music and silence activities.",                                                    price: "₹1,299", priceNum: 1299, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_9x14ko9x14ko9x14-M4cWFx20BXtrDeoABqKHvC3RD2Huer.png", ageRange: "3 – 8 years", material: "Polished brass bell, lacquered hardwood handle", skills: ["Sound discrimination", "Music awareness", "Self-regulation", "Sensorial exploration"] },
  { id: 25, name: "Montessori Clock",               description: "The Montessori Clock introduces children to reading time through movable hour and minute hands and hands-on clock activities.",                              price: "₹789",   priceNum: 789,  image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_4yk6w34yk6w34yk6-8J4OycVEQQtuYLMd9zRj58DhmMXsIi.png", ageRange: "4 – 7 years", material: "Wooden learning clock", skills: ["Time recognition", "Number understanding", "Logical thinking", "Concentration", "Practical math skills"] },
  { id: 26, name: "Bead Chain Storage Box",         description: "A dark walnut lidded box holding a full set of coloured glass bead chains, keeping them organised and tangle-free.",                                          price: "₹2,199", priceNum: 2199, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_e19k7we19k7we19k-46PG5uW8XEOKw0z3qd27r0n5ORbeOD.png", ageRange: "4 – 9 years", material: "Solid walnut box with lid, glass bead chains on wire", skills: ["Organisation", "Skip counting", "Fine motor", "Independence"] },
  { id: 27, name: "World Puzzle Map",               description: "A large blue wooden puzzle board featuring colour-coded continent pieces fitted with wooden pin knobs for easy lifting.",                                      price: "₹3,499", priceNum: 3499, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_cm0vq8cm0vq8cm0v-DTHKq9fU43KJ5jDUFhixCExO7I3JDt.png", ageRange: "4 – 9 years", material: "Solid wood board, painted wooden continent pieces, pin knobs", skills: ["Geography", "Map reading", "Fine motor", "Cultural awareness"] },
  { id: 28, name: "Knobless Cylinders — Red & Purple", description: "Two matching walnut boxes each holding graduated wooden cylinders in deep red and purple.",                                                               price: "₹3,799", priceNum: 3799, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_o4tnqlo4tnqlo4tn-nwYgkKW7xvEixvHi0CFv0rPj27XgDi.png", ageRange: "3 – 7 years", material: "Solid walnut boxes, lacquered hardwood cylinders", skills: ["Size grading", "Visual discrimination", "Pattern making", "Sensorial development"] },
  { id: 29, name: "Practical Life Materials",       description: "Practical Life Materials help children develop independence and everyday life skills through purposeful activities such as pouring, spooning, buttoning, and cleaning. This includes all sorts of practical life materials available.", price: "Price on request", priceNum: 0, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mvj199mvj199mvj1-P9xPsrkpDzX0kh0uFAQK2EUS57Ag6F.png", ageRange: "2 – 6 years", material: "Wood, metal, fabric, child-safe accessories", skills: ["Independence", "Fine motor skills", "Concentration", "Coordination", "Care of environment", "Practical life skills"] },
  { id: 30, name: "Geometric Shape Strip Board",    description: "A long pink wooden strip holding five blue inset shapes for form recognition and geometric vocabulary.",                                                       price: "₹1,299", priceNum: 1299, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_nwfrtmnwfrtmnwfr-E4EUMu9mdNhHedgGK9QCWHJEgUkVXz.png", ageRange: "3 – 6 years", material: "Painted hardwood board, painted wooden inset pieces", skills: ["Shape recognition", "Geometry", "Fine motor", "Vocabulary"] },
  { id: 31, name: "Small Number Rods",               description: "Small Number Rods introduce children to quantity and number sequencing using concrete wooden rods of varying lengths. Children learn counting and early arithmetic concepts visually and physically.", price: "₹3,199", priceNum: 3199, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_mwtfdzmwtfdzmwtf-zj8F618wkfqAwzRFzmWtLtsVS5VBtd.png", ageRange: "3 – 6 years", material: "Colored wooden rods", skills: ["Counting skills", "Number sequencing", "Quantity understanding", "Logical thinking", "Coordination", "Concentration"] },
  { id: 32, name: "Smelling Bottles",               description: "Smelling Bottles refine a child's sense of smell by encouraging identification and matching of different scents. This sensorial activity develops sensory awareness and concentration.",   price: "₹1,899", priceNum: 1899, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_jxjnltjxjnltjxjn-ChgqQibaRDQEGNlvLTTsfJv7LjvIU3.png", ageRange: "3 – 6 years", material: "Wooden box, scent bottles", skills: ["Olfactory discrimination", "Sensory development", "Memory skills", "Concentration", "Observation skills"] },
  { id: 33, name: "Large Hexagonal Box",             description: "The Large Hexagonal Box helps children explore advanced geometric patterns and shape relationships through constructive activities.",                      price: "₹1,849", priceNum: 1849, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_s1s5tfs1s5tfs1s5-HWeJIgPh99lVxXoyt9aqzKgmzrxcBk.png", ageRange: "4 – 7 years", material: "Wooden box with geometric triangle pieces", skills: ["Spatial awareness", "Pattern recognition", "Logical thinking", "Geometry concepts", "Concentration"] },
  { id: 34, name: "Baric Tablets",                  description: "Baric Tablets help children differentiate weights through tactile exploration, refining the baric sense and sensory perception.",                          price: "₹2,949", priceNum: 2949, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_thcx49thcx49thcx-nezysJzIPig7IcN7RhvaTxRbfHAtDQ.png", ageRange: "3 – 6 years", material: "Wooden tablets of varying weights", skills: ["Weight discrimination", "Sensorial development", "Concentration", "Observation skills", "Memory development"] },
  { id: 35, name: "Small Movable Alphabet Tray",    description: "A walnut grid tray with 24 compartments each holding yellow plastic letter tiles for composing words.",                                                       price: "₹2,799", priceNum: 2799, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_sflzn1sflzn1sflz-BhBOWKGL8xa8HcSYhxnCrHc0hb4K0y.png", ageRange: "4 – 7 years", material: "Solid walnut tray, yellow plastic letter tiles", skills: ["Phonics", "Spelling", "Word building", "Pre-writing"] },
  { id: 36, name: "Thermic Tablets",                description: "Thermic Tablets help children identify temperature differences through touch, refining thermal sensory perception.",                                        price: "₹1,449", priceNum: 1449, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_k7ro8qk7ro8qk7ro-CB9eNKhkMGXs7b7Q6ClXYFR61FiVem.png", ageRange: "3 – 6 years", material: "Tablets made from different materials", skills: ["Thermal discrimination", "Sensorial refinement", "Observation skills", "Concentration", "Sensory awareness"] },
  { id: 37, name: "Presentation Tray",              description: "The Presentation Tray is used to organize and present Montessori activities neatly. It helps children carry materials independently and encourages order, responsibility, and care of the environment.", price: "₹2,299", priceNum: 2299, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ke95h6ke95h6ke95-WGPX4G5i0D86kl3yXoEuV9VVGQzdE3.png", ageRange: "2 – 6 years", material: "Wooden tray with smooth finish", skills: ["Independence", "Coordination", "Orderliness", "Practical life skills", "Concentration", "Responsibility"] },
  { id: 38, name: "Chalkboard Writing Box",         description: "A solid walnut hinged box with a dark slate chalkboard panel for tracing letters and numbers.",                                                               price: "₹1,699", priceNum: 1699, image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_xwvo26xwvo26xwvo-BhQPgph5CgPFsxgK28rtlkdILSZ3BT.png", ageRange: "3 – 6 years", material: "Solid walnut hinged box, dark slate chalkboard panel", skills: ["Pre-writing", "Letter tracing", "Fine motor", "Hand control"] },
];

/* ─── Categories & helpers ───────────────────────────────────── */
const CATEGORY_ORDER = ["Sensorial", "Mathematics", "Language", "Practical Life", "Geography", "Music"];

const CATEGORY_COLORS: Record<string, { bg: string; accent: string; pill: string }> = {
  Sensorial:       { bg: "#FFF7ED", accent: "#C8873A", pill: "#8B4A0F" },
  Mathematics:     { bg: "#EFF6FF", accent: "#3B82F6", pill: "#1D4ED8" },
  Language:        { bg: "#F0FDF4", accent: "#4A9E6B", pill: "#166534" },
  "Practical Life":{ bg: "#FFF1F2", accent: "#E07A5F", pill: "#9F1239" },
  Geography:       { bg: "#F5F3FF", accent: "#7C3AED", pill: "#4C1D95" },
  Music:           { bg: "#FFFBEB", accent: "#D97706", pill: "#78350F" },
};

function categorise(p: Product): string {
  const s = p.skills.join(" ");
  if (["Music", "Sound discrimination"].some(k => s.includes(k))) return "Music";
  if (["Geography", "Map", "Cultural"].some(k => s.includes(k))) return "Geography";
  if (["Pouring", "Independence", "Hand-eye", "Organisation"].some(k => s.includes(k))) return "Practical Life";
  if (["Phonics", "Spelling", "Letter", "Language", "Pre-writing", "Pre-reading", "Phonetics", "Word"].some(k => s.includes(k))) return "Language";
  if (["Number", "Counting", "Multiplication", "Addition", "Decimal", "Arithmetic", "Skip counting", "Place value", "Zero concept"].some(k => s.includes(k))) return "Mathematics";
  return "Sensorial";
}

const SORT_OPTIONS = [
  { label: "Featured",          value: "featured"  },
  { label: "Price: Low to High",value: "price-asc" },
  { label: "Price: High to Low",value: "price-desc"},
  { label: "Name A–Z",          value: "name-asc"  },
];

/* ─── Product card — matches home page collection card design ── */
function ProductCard({
  product, index, onOpen,
}: {
  product: Product;
  index: number;
  onOpen: (p: Product) => void;
}) {
  const { ref, visible } = useInView(0.08);

  return (
    <button
      ref={ref}
      onClick={() => onOpen(product)}
      className="group flex flex-col text-left border-none outline-none bg-transparent p-0"
      aria-label={`View details for ${product.name}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${(index % 4) * 0.08}s, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${(index % 4) * 0.08}s`,
      }}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-secondary" style={{ isolation: "isolate" }}>
        <FadeImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle dark veil on hover */}
        <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/15" />

        {/* Plus button — bottom-right corner, covers watermark */}
        <div
          className="absolute bottom-2.5 right-2.5 flex size-12 items-center justify-center rounded-full border-2 border-white/90 bg-black/25 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#c8873a] group-hover:bg-[#c8873a] group-hover:shadow-[0_6px_24px_rgba(200,135,58,0.55)]"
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

      {/* Meta */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold leading-snug text-foreground">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-foreground">{product.price}</span>
      </div>
    </button>
  );
}

/* ─── Search suggestions dropdown ───────────────────────────── */
function SearchSuggestions({
  query,
  products,
  onSelect,
}: {
  query: string;
  products: Product[];
  onSelect: (name: string) => void;
}) {
  if (!query.trim() || query.length < 2) return null;
  const q = query.toLowerCase();
  const suggestions = products
    .filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.skills.some(s => s.toLowerCase().includes(q))
    )
    .slice(0, 6);
  if (suggestions.length === 0) return null;

  return (
    <div
      className="absolute top-full left-0 right-0 z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-white shadow-xl"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
    >
      {suggestions.map((p) => (
        <button
          key={p.id}
          className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[#FFF7ED]"
          onMouseDown={(e) => { e.preventDefault(); onSelect(p.name); }}
        >
          <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-lg bg-[#f5ede0]">
            <Image src={p.image} alt={p.name} fill className="object-contain p-1" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>{p.name}</p>
            <p className="truncate text-xs text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>{p.ageRange}</p>
          </div>
          <span className="text-sm font-semibold" style={{ fontFamily: "var(--font-cormorant)", color: "#c8873a" }}>{p.price}</span>
        </button>
      ))}
    </div>
  );
}

/* ─── Category section ───────────────────────────────────────── */
const PAGE_SIZE = 4;

function CategorySection({
  category,
  products,
  onOpen,
}: {
  category: string;
  products: Product[];
  onOpen: (p: Product) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const { ref, visible } = useInView(0.08);
  const colors = CATEGORY_COLORS[category] ?? CATEGORY_COLORS["Sensorial"];
  const displayed = showAll ? products : products.slice(0, PAGE_SIZE);
  const hasMore = products.length > PAGE_SIZE;

  return (
    <div ref={ref} className="mb-16">
      {/* Section header */}
      <div
        className="mb-6 flex items-end justify-between"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 rounded-full" style={{ background: colors.accent }} />
          <div>
            <h2
              className="text-2xl sm:text-3xl text-foreground"
              style={{ fontFamily: "var(--font-cormorant)", fontWeight: 700 }}
            >
              {category}
            </h2>
            <p className="text-xs uppercase tracking-[0.2em] mt-0.5" style={{ fontFamily: "var(--font-dm-sans)", color: colors.accent }}>
              {products.length} {products.length === 1 ? "product" : "products"}
            </p>
          </div>
        </div>
        {hasMore && !showAll && (
          <button
            onClick={() => setShowAll(true)}
            className="flex items-center gap-1 text-xs uppercase tracking-widest transition-colors hover:opacity-70"
            style={{ fontFamily: "var(--font-dm-sans)", color: colors.accent }}
          >
            View all <ChevronDown size={13} />
          </button>
        )}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
        {displayed.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            onOpen={onOpen}
          />
        ))}
      </div>

      {/* Pagination row */}
      {hasMore && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 rounded-full border px-6 py-2.5 text-xs uppercase tracking-widest transition-all hover:scale-105"
            style={{
              fontFamily: "var(--font-dm-sans)",
              borderColor: colors.accent,
              color: colors.accent,
              background: showAll ? `${colors.accent}15` : "transparent",
            }}
          >
            {showAll ? "Show less" : `Show all ${products.length} products`}
          </button>
          <span className="text-xs text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>
            {showAll ? products.length : Math.min(PAGE_SIZE, products.length)} / {products.length}
          </span>
        </div>
      )}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function ProductsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const searchBarRef = useInView(0.1);
  const ctaRef = useInView(0.1);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Debounce query
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 220);
    return () => clearTimeout(t);
  }, [query]);

  // Hero parallax
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) heroRef.current.style.transform = `translateY(${window.scrollY * 0.28}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close suggestions + sort on outside click
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const filtered = useMemo(() => {
    let list = [...ALL_PRODUCTS];
    if (activeCategory !== "All") list = list.filter(p => categorise(p) === activeCategory);
    if (debouncedQuery.trim()) {
      const q = debouncedQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.skills.some(s => s.toLowerCase().includes(q))
      );
    }
    if (sortBy === "price-asc")  list.sort((a, b) => a.priceNum - b.priceNum);
    if (sortBy === "price-desc") list.sort((a, b) => b.priceNum - a.priceNum);
    if (sortBy === "name-asc")   list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [debouncedQuery, activeCategory, sortBy]);

  // Group by category (maintain order)
  const grouped = useMemo(() => {
    const map: Record<string, Product[]> = {};
    for (const cat of CATEGORY_ORDER) map[cat] = [];
    for (const p of filtered) {
      const cat = categorise(p);
      if (!map[cat]) map[cat] = [];
      map[cat].push(p);
    }
    return CATEGORY_ORDER.map(cat => ({ category: cat, products: map[cat] ?? [] })).filter(g => g.products.length > 0);
  }, [filtered]);

  const openModal = useCallback((p: Product) => {
    setSelectedProduct(p);
    setModalOpen(true);
  }, []);

  return (
    <main className="min-h-screen bg-transparent">
      <Header />

      {/* ── HERO ── */}
      <section className="relative h-[85vh] min-h-[500px] overflow-hidden" aria-label="TG Montessori Products">
        <HeroSlider
          images={[
            {
              src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_svux7osvux7osvux-sjXF68wd9Ex6doMGZacVSBMRI5kWXH.png",
              alt: "Montessori classroom with wooden learning materials",
            },
            {
              src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_69wsgb69wsgb69ws-cRWH1YTmkoensCxJZ6RMQ9RmmK70JI.png",
              alt: "Bright Montessori classroom with large windows and green garden",
            },
          ]}
          interval={4000}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(10,5,2,0.85) 0%, rgba(10,5,2,0.52) 50%, rgba(10,5,2,0.76) 100%)" }}
        />
        {/* Bottom fade — blends hero into page background */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #f5f0ea 100%)" }}
        />

        {/* Content row */}
        <div className="absolute inset-0 flex items-center justify-between px-6 pt-16 pb-8 md:px-16 md:pt-20 lg:px-24">

          {/* Left text */}
          <div className="max-w-md z-10">
            <div
              className="flex items-center gap-3 mb-4"
              style={{ animation: "heroFadeUp 0.7s 0.05s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              <div className="h-px w-8" style={{ background: "#d4a66a" }} />
              <p className="text-[10px] uppercase tracking-[0.35em]" style={{ fontFamily: "var(--font-dm-sans)", color: "#d4a66a" }}>
                Our Collection
              </p>
            </div>

            <h1 style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600, lineHeight: 1.08 }}>
              <span
                className="block text-white"
                style={{ fontSize: "clamp(1.8rem, 5vw, 3.2rem)", animation: "heroFadeUp 0.8s 0.15s cubic-bezier(0.22,1,0.36,1) both" }}
              >
                Every Child
              </span>
              <span
                className="block"
                style={{ fontSize: "clamp(1.8rem, 5vw, 3.2rem)", color: "#e8c07a", fontStyle: "italic", animation: "heroFadeUp 0.8s 0.28s cubic-bezier(0.22,1,0.36,1) both" }}
              >
                Deserves the Best.
              </span>
            </h1>

            <div
              className="mt-4 mb-3 h-px w-16"
              style={{ background: "rgba(255,255,255,0.2)", animation: "heroFadeUp 0.7s 0.42s cubic-bezier(0.22,1,0.36,1) both" }}
            />
            <p
              className="text-xs leading-relaxed max-w-sm"
              style={{ fontFamily: "var(--font-dm-sans)", color: "rgba(255,255,255,0.72)", animation: "heroFadeUp 0.8s 0.5s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              38 handcrafted Montessori materials — built with natural wood, designed for curious minds, and delivered across India.
            </p>

            <div
              className="mt-4 flex flex-wrap gap-2"
              style={{ animation: "heroFadeUp 0.8s 0.62s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              {["38 Products", "Natural Wood", "AMI Certified"].map(tag => (
                <span
                  key={tag}
                  className="rounded-full border px-2.5 py-0.5 text-[9px] uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-dm-sans)", borderColor: "rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.65)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — full-height child with glow animation, overflows below wave */}
          <div
            className="hidden sm:flex items-end justify-center flex-shrink-0"
            style={{
              width: "clamp(250px, 40vw, 480px)",
              height: "100%",
              marginBottom: "-32px",
              animation: "heroFadeUp 1s 0.35s cubic-bezier(0.22,1,0.36,1) both",
            }}
          >
            <ChildGlowEffect
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jen-theodore-ualbj7tyJH0-unsplash-removebg-preview-1UJFL5fknYqSMoCMxFvkNkdawFmBpz.png"
              alt="Excited boy celebrating with arms raised"
            />
          </div>
        </div>

        {/* Bottom wave - REMOVED */}
      </section>

      {/* ── SEARCH + FILTERS ── */}
      <section
        ref={searchBarRef.ref}
        className="relative z-50 bg-background px-4 py-4 md:px-16 lg:px-24"
        style={{
          opacity: searchBarRef.visible ? 1 : 0,
          transform: searchBarRef.visible ? "translateY(0)" : "translateY(-16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search with suggestions */}
            <div className="relative flex-1 max-w-md" ref={searchRef}>
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Search products, skills..."
                value={query}
                onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full rounded-full border border-border bg-card/60 py-2.5 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#c8873a]/40"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              />
              {query && (
                <button
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground z-10"
                  onClick={() => { setQuery(""); setDebouncedQuery(""); setShowSuggestions(false); }}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
              {showSuggestions && (
                <SearchSuggestions
                  query={debouncedQuery}
                  products={ALL_PRODUCTS}
                  onSelect={(name) => { setQuery(name); setDebouncedQuery(name); setShowSuggestions(false); }}
                />
              )}
            </div>

            {/* Sort — custom themed dropdown */}
            <div className="relative flex items-center gap-2" ref={sortRef} style={{ zIndex: 100 }}>
              <span
                className="text-xs uppercase tracking-[0.2em] text-muted-foreground"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Sort:
              </span>
              <button
                onClick={() => setSortOpen(o => !o)}
                className="flex items-center gap-2 rounded-full border px-4 py-2 text-xs transition-all hover:shadow-sm"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  background: sortOpen ? "#2e1a0e" : "#fdf6ed",
                  borderColor: sortOpen ? "#2e1a0e" : "#d4a66a",
                  color: sortOpen ? "#e8c07a" : "#2e1a0e",
                  fontWeight: 500,
                  minWidth: "9rem",
                  justifyContent: "space-between",
                }}
                aria-expanded={sortOpen}
                aria-haspopup="listbox"
              >
                <span>{SORT_OPTIONS.find(o => o.value === sortBy)?.label ?? "Featured"}</span>
                <ChevronDown
                  size={13}
                  style={{
                    transition: "transform 0.25s ease",
                    transform: sortOpen ? "rotate(180deg)" : "rotate(0deg)",
                    color: sortOpen ? "#e8c07a" : "#c8873a",
                  }}
                />
              </button>
              {sortOpen && (
                <div
                  className="absolute right-0 top-full z-[9999] mt-1.5 overflow-visible rounded-xl border bg-white"
                  style={{
                    borderColor: "#e8d5b7",
                    boxShadow: "0 8px 32px rgba(46,26,14,0.14)",
                    minWidth: "10.5rem",
                    isolation: "isolate",
                  }}
                  role="listbox"
                >
                  {SORT_OPTIONS.map(o => (
                    <button
                      key={o.value}
                      role="option"
                      aria-selected={sortBy === o.value}
                      onClick={() => { setSortBy(o.value); setSortOpen(false); }}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-xs transition-colors hover:bg-amber-50"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        background: sortBy === o.value ? "#fdf0dc" : "transparent",
                        color: sortBy === o.value ? "#8B4A0F" : "#2e1a0e",
                        fontWeight: sortBy === o.value ? 600 : 400,
                      }}
                    >
                      {o.label}
                      {sortBy === o.value && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M2 6l3 3 5-5" stroke="#c8873a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Category pills */}
          <div className="mt-3 flex flex-wrap gap-2 justify-start">
            {["All", ...CATEGORY_ORDER].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full border px-3 py-1.5 text-[10px] sm:text-xs sm:px-4 uppercase tracking-widest transition-all hover:scale-105"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  background: activeCategory === cat ? "#2e1a0e" : "transparent",
                  color:      activeCategory === cat ? "#e8c07a" : "var(--muted-foreground)",
                  borderColor:activeCategory === cat ? "#2e1a0e" : "var(--border)",
                }}
              >
                {cat}
              </button>
            ))}
            {(query || activeCategory !== "All") && (
              <button
                onClick={() => { setQuery(""); setDebouncedQuery(""); setActiveCategory("All"); }}
                className="flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <X size={11} /> Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── PRODUCT GRID by category ── */}
      <section className="relative bg-background px-4 py-14 md:px-16 lg:px-24 overflow-hidden">
        {/* Ambient floating shapes — hidden on mobile */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full hidden md:block"
          aria-hidden="true"
          style={{ opacity: 0.45 }}
        >
          {/* Large slow-rotating ring top-right */}
          <circle cx="92%" cy="8%" r="120" fill="none" stroke="#d4a66a" strokeWidth="1.2" strokeDasharray="18 10"
            style={{ animation: "floatShape1 22s linear infinite", transformOrigin: "92% 8%" }} />
          {/* Medium diamond centre-left */}
          <rect x="4%" y="38%" width="60" height="60" rx="8" fill="none" stroke="#c8873a" strokeWidth="1"
            style={{ transform: "rotate(45deg)", animation: "floatShape2 17s ease-in-out infinite", transformOrigin: "4% 38%" }} />
          {/* Small circle bottom-right */}
          <circle cx="88%" cy="72%" r="40" fill="none" stroke="#e8c07a" strokeWidth="1"
            style={{ animation: "floatShape3 13s ease-in-out infinite", transformOrigin: "88% 72%" }} />
          {/* Tiny rotator top-left */}
          <rect x="2%" y="15%" width="28" height="28" fill="none" stroke="#d4a66a" strokeWidth="1.2"
            style={{ transform: "rotate(15deg)", animation: "floatShape1 9s linear infinite reverse", transformOrigin: "2% 15%" }} />
          {/* Dashed oval mid-right */}
          <ellipse cx="95%" cy="50%" rx="55" ry="30" fill="none" stroke="#c8873a" strokeWidth="0.9" strokeDasharray="8 6"
            style={{ animation: "floatShape2 20s ease-in-out infinite reverse", transformOrigin: "95% 50%" }} />
          {/* Cross / plus marker bottom-left */}
          <line x1="7%" y1="82%" x2="7%" y2="90%" stroke="#d4a66a" strokeWidth="1.2"
            style={{ animation: "floatShape3 11s ease-in-out infinite", transformOrigin: "7% 86%" }} />
          <line x1="3%" y1="86%" x2="11%" y2="86%" stroke="#d4a66a" strokeWidth="1.2"
            style={{ animation: "floatShape3 11s ease-in-out infinite", transformOrigin: "7% 86%" }} />
        </svg>
        <div className="relative mx-auto max-w-7xl">

          {/* Result summary */}
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
              {activeCategory !== "All" && <> in <span style={{ color: "#c8873a" }}>{activeCategory}</span></>}
            </p>
            {debouncedQuery && (
              <p className="mt-0.5 text-xs text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Results for &ldquo;<span className="text-foreground">{debouncedQuery}</span>&rdquo;
              </p>
            )}
          </div>

          {grouped.length > 0 ? (
            grouped.map(({ category, products }) => (
              <CategorySection
                key={category}
                category={category}
                products={products}
                onOpen={openModal}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <path d="M20 8 L40 28 L20 48 L0 28 Z" fill="#c8873a" opacity=".18"/>
                <path d="M24 16 L36 28 L24 40 L12 28 Z" fill="#c8873a" opacity=".5"/>
              </svg>
              <p className="mt-4 text-xl text-foreground" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}>No products found</p>
              <p className="mt-2 text-sm text-muted-foreground" style={{ fontFamily: "var(--font-dm-sans)" }}>Try a different search term or category.</p>
              <button
                className="mt-6 rounded-full border border-border px-6 py-2.5 text-xs uppercase tracking-widest text-foreground transition-colors hover:bg-foreground hover:text-background"
                style={{ fontFamily: "var(--font-dm-sans)" }}
                onClick={() => { setQuery(""); setDebouncedQuery(""); setActiveCategory("All"); }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA BANNER */}
      <section className="relative overflow-hidden px-6 py-20 md:px-16 md:py-28 lg:px-24">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_g6sowqg6sowqg6so-tKEFXpFgo6RpXNAnyWN8lH8Gyhdyti.png"
          alt="Colorful Montessori kindergarten classroom"
          fill
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, rgba(20,10,4,0.82) 0%, rgba(20,10,4,0.90) 100%)" }}
        />
        <div
          ref={ctaRef.ref}
          className="relative z-10 mx-auto max-w-4xl text-center"
          style={{
            opacity: ctaRef.visible ? 1 : 0,
            transform: ctaRef.visible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.85s ease, transform 0.85s ease",
          }}
        >
          <p className="text-xs uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-dm-sans)", color: "#e8c07a" }}>
            Quality You Can Trust
          </p>
          <h2
            className="mx-auto mt-4 max-w-2xl text-3xl leading-snug text-white sm:text-4xl md:text-5xl text-balance"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600 }}
          >
            Safe by design.{" "}
            <span style={{ color: "#e8c07a" }}>Built to last.</span>
          </h2>
          <p
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)", color: "rgba(255,255,255,0.80)" }}
          >
            ISO-certified manufacturing, natural wood throughout, and every product rigorously tested for safety — because the youngest hands deserve nothing less. Serving educators and families across India.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs uppercase tracking-widest font-bold text-white transition-all hover:brightness-90 shadow-2xl"
              style={{ fontFamily: "var(--font-dm-sans)", background: "#1a1a1a" }}
            >
              Get in Touch
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border px-8 py-3.5 text-xs uppercase tracking-widest text-white transition-all hover:bg-white hover:text-foreground"
              style={{ fontFamily: "var(--font-dm-sans)", borderColor: "rgba(255,255,255,0.35)" }}
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />

      <ProductModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />

      <style jsx global>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes btnSlideUp {
          from { transform: translateY(18px); }
          to   { transform: translateY(0); }
        }
        @keyframes floatShape1 {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes floatShape2 {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50%       { transform: translateY(-18px) rotate(45deg); }
        }
        @keyframes floatShape3 {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(12px); }
        }
        .group-hover\\:scale-108:hover { transform: scale(1.08); }
      `}</style>
    </main>
  );
}
