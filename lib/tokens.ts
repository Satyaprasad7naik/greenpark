export const colors = {
  // Primary - Forest + Earth
  forestDeep: "#1a2e1f", // deep forest green - primary dark
  forestMid: "#2d4a33", // mid forest green
  forestLight: "#4a7a52", // light forest accent

  // Earth + Stone
  wetEarth: "#3d2b1f", // wet soil brown
  stone: "#6b6055", // carved stone grey-brown
  sandalBeige: "#c4a882", // sandalwood beige
  warmCream: "#f5efe6", // warm cream - primary light surface

  // Night + Sky
  midnightBlue: "#0f1a2e", // midnight sky
  monsoonBlue: "#1e3a5f", // monsoon river blue

  // Sacred Accents
  brass: "#b8902a", // muted brass - primary accent
  brassLight: "#d4a843", // lighter brass hover
  saffronGlow: "#e8752a", // controlled saffron - use sparingly
  lotusPink: "#c4738a", // lotus petal - use very sparingly

  // Neutrals
  charcoal: "#1c1c1a", // near-black
  ashGrey: "#8a8478", // muted text
  mistGrey: "#d4cfc8", // borders, dividers
  fogWhite: "#faf7f2", // page background

  // Semantic
  success: "#3d7a4a", // forest-toned success
  warning: "#b87a1a", // brass-toned warning
  error: "#8a3030", // muted error - never neon red

  // Overlays
  overlay20: "rgba(26, 46, 31, 0.20)",
  overlay60: "rgba(15, 26, 46, 0.60)",
  overlay80: "rgba(28, 28, 26, 0.80)",
} as const;

export const typography = {
  // Display font - only for hero headlines
  fontDisplay: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
  // UI font - clean, elegant, modern
  fontUI: '"DM Sans", "Plus Jakarta Sans", system-ui, sans-serif',
  // Mono - for metrics, labels
  fontMono: '"JetBrains Mono", "Fira Code", monospace',

  // Scale (fluid, clamp-based)
  heroDisplay: "clamp(3rem, 8vw, 7rem)", // hero headline
  h1: "clamp(2.25rem, 5vw, 4rem)",
  h2: "clamp(1.75rem, 3.5vw, 2.75rem)",
  h3: "clamp(1.25rem, 2.5vw, 1.75rem)",
  bodyLarge: "clamp(1rem, 1.5vw, 1.2rem)",
  body: "1rem",
  caption: "0.875rem",
  label: "0.75rem",

  // Weights
  weightLight: 300,
  weightRegular: 400,
  weightMedium: 500,
  weightDisplay: 300, // display font looks best light

  // Line heights
  lineHero: 1.05,
  lineHeading: 1.2,
  lineBody: 1.75,

  // Tracking
  trackingTight: "-0.03em",
  trackingWide: "0.12em",
  trackingLabel: "0.2em", // for ALL CAPS labels
} as const;

export const spacing = {
  // Section spacing
  sectionXL: "clamp(6rem, 12vw, 10rem)",
  sectionLG: "clamp(4rem, 8vw, 7rem)",
  sectionMD: "clamp(2.5rem, 5vw, 4rem)",

  // Component spacing
  cardPad: "clamp(1.5rem, 3vw, 2.5rem)",
  contentMax: "1200px",
  contentMD: "800px",
  contentSM: "560px",

  // Grid gaps
  gridLG: "clamp(1.5rem, 3vw, 2.5rem)",
  gridMD: "clamp(1rem, 2vw, 1.5rem)",
  gridSM: "0.75rem",
} as const;

export const motion = {
  // Durations
  instant: 100,
  fast: 200,
  standard: 400,
  slow: 700,
  cinematic: 1200,
  ambient: 3000,

  // Easings (CSS cubic-bezier strings)
  easeNature: "cubic-bezier(0.25, 0.46, 0.45, 0.94)", // organic, leaf-like
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  easeSpring: "cubic-bezier(0.34, 1.56, 0.64, 1)", // subtle spring
  easeGSAP: "power3.out", // GSAP string
  easeGSAPAmbient: "sine.inOut", // for ambient motion
} as const;
