/**
 * Centralized Media Manifest for Odiyar House and Farms (@odiyarhouse)
 * Every frame uses actual property DSLR photography from public/images/odiyar/
 */

export const MEDIA_MANIFEST = {
  heroFacade: {
    id: 'hero-facade',
    localSrc: '/images/odiyar/hero-valley-doors.webp',
    fallbackSrc: '/images/odiyar/hero-valley-doors.webp',
    alt: 'Double timber doors opening from Odiyar House onto the wooden balcony overlooking the Pangot valley at 1,980m',
    aspect: '16/9',
    caption: 'Mahrora Village, Bagar — 1,980m elevation',
    category: 'Architecture',
  },

  // Architectural Craft Triptych (3 staggered frames)
  craftTimberJoinery: {
    id: 'timber-roof-craft',
    localSrc: '/images/odiyar/exterior-balcony-ridge.webp',
    fallbackSrc: '/images/odiyar/exterior-balcony-ridge.webp',
    alt: 'Salvaged Himalayan timber balcony and bamboo-matting roof eaves overlooking the Pangot ridge',
    aspect: '3/2',
    caption: 'Salvaged deodar & cedar joinery',
    category: 'Architecture',
  },
  craftStoneMasonry: {
    id: 'stone-masonry-wall',
    localSrc: '/images/odiyar/exterior-stone-marigolds.webp',
    fallbackSrc: '/images/odiyar/exterior-stone-marigolds.webp',
    alt: 'Hand-dressed local Kumaoni stone masonry and timber balcony framed by marigolds',
    aspect: '2/3',
    caption: 'Hand-dressed local stone masonry',
    category: 'Architecture',
  },
  craftMudPlaster: {
    id: 'mud-plaster-room-1',
    localSrc: '/images/odiyar/mud-wall-timber-floor.webp',
    fallbackSrc: '/images/odiyar/mud-wall-timber-floor.webp',
    alt: 'Hand-applied natural mud plaster interior wall and reclaimed timber flooring',
    aspect: '3/2',
    caption: 'Breathable natural mud plaster envelope',
    category: 'Interiors',
  },

  // Living Spaces: Cedar Balcony Rooms (4 frames)
  cedarBalcony1: {
    id: 'kath-kuni-balcony',
    localSrc: '/images/odiyar/sunlit-balcony-bedroom.webp',
    fallbackSrc: '/images/odiyar/sunlit-balcony-bedroom.webp',
    alt: 'Sunlit Cedar Balcony Room with double timber doors opening to the Kumaon valley',
    aspect: '3/2',
    caption: 'Timber deck facing the Kumaon valley',
    category: 'Architecture',
  },
  cedarBalcony2: {
    id: 'cedar-bed-linen',
    localSrc: '/images/odiyar/floral-quilt-window-seat.webp',
    fallbackSrc: '/images/odiyar/floral-quilt-window-seat.webp',
    alt: 'Warm floral quilt, mud-plastered walls, and cushioned window seat in the Cedar Balcony Room',
    aspect: '3/2',
    caption: 'Handloom warmth & mud-plaster walls',
    category: 'Interiors',
  },
  cedarBalcony3: {
    id: 'cedar-ceiling-detail',
    localSrc: '/images/odiyar/sunlit-bath-blue-window.webp',
    fallbackSrc: '/images/odiyar/sunlit-bath-blue-window.webp',
    alt: 'Sunlit minimalist bath with painted Pahadi blue window, brass mirror, and indoor plants',
    aspect: '3/2',
    caption: 'Sunlit bath & Pahadi blue window',
    category: 'Interiors',
  },
  cedarBalcony4: {
    id: 'cedar-morning-mist',
    localSrc: '/images/odiyar/misty-eaves-valley.webp',
    fallbackSrc: '/images/odiyar/misty-eaves-valley.webp',
    alt: 'Early morning valley mist drifting past the scalloped bamboo-matting eaves in Pangot',
    aspect: '3/2',
    caption: 'Dawn mist from the upper deck',
    category: 'Slow Mornings',
  },

  // Living Spaces: Window-Seat Sanctuary (4 frames)
  windowSeat1: {
    id: 'window-seat-morning',
    localSrc: '/images/odiyar/window-seat-stone-pillar.webp',
    fallbackSrc: '/images/odiyar/window-seat-stone-pillar.webp',
    alt: 'Deep sunlit timber window seat beside dressed stone masonry pillar',
    aspect: '3/2',
    caption: 'Sunlit reading nook in salvaged timber',
    category: 'Interiors',
  },
  windowSeat2: {
    id: 'window-seat-chai',
    localSrc: '/images/odiyar/window-seat-teapot.webp',
    fallbackSrc: '/images/odiyar/window-seat-teapot.webp',
    alt: 'Cast-iron teapot and handwoven cushions on the timber window seat',
    aspect: '3/2',
    caption: 'First steep at 1,980m',
    category: 'Slow Mornings',
  },
  windowSeat3: {
    id: 'window-seat-books',
    localSrc: '/images/odiyar/corner-window-sanctuary.webp',
    fallbackSrc: '/images/odiyar/corner-window-sanctuary.webp',
    alt: 'Corner window-seat sanctuary with valley views and warm mud-plaster walls',
    aspect: '3/2',
    caption: 'Quiet afternoons by the bay window',
    category: 'Interiors',
  },
  windowSeat4: {
    id: 'window-seat-dusk',
    localSrc: '/images/odiyar/timber-door-mist.webp',
    fallbackSrc: '/images/odiyar/timber-door-mist.webp',
    alt: 'Timber balcony door framing drifting mountain mist over Bagar',
    aspect: '3/2',
    caption: 'Mist settles over Bagar',
    category: 'Slow Mornings',
  },

  // Living Spaces: Full Homestead Buyout (4 frames)
  homestead1: {
    id: 'courtyard-dusk',
    localSrc: '/images/odiyar/mud-plaster-room-wide.webp',
    fallbackSrc: '/images/odiyar/mud-plaster-room-wide.webp',
    alt: 'Wide view of the mud-plastered homestead room with timber ceiling and blue door',
    aspect: '3/2',
    caption: 'The homestead living quarters',
    category: 'Architecture',
  },
  homestead2: {
    id: 'blue-pahadi-door',
    localSrc: '/images/odiyar/blue-door-terracotta.webp',
    fallbackSrc: '/images/odiyar/blue-door-terracotta.webp',
    alt: 'Signature painted Pahadi blue wooden door set in warm terracotta mud-plaster wall',
    aspect: '3/2',
    caption: 'Pahadi Pehchaan — the signature blue door',
    category: 'Architecture',
  },
  homestead3: {
    id: 'homestead-dining',
    localSrc: '/images/odiyar/window-seat-bed-warm.webp',
    fallbackSrc: '/images/odiyar/window-seat-bed-warm.webp',
    alt: 'Warm terracotta and mud-plastered suite bathed in evening light',
    aspect: '3/2',
    caption: 'Warmth of the Kumaoni homestead',
    category: 'Slow Mornings',
  },
  homestead4: {
    id: 'homestead-orchard',
    localSrc: '/images/odiyar/mahrora-terraced-hills.webp',
    fallbackSrc: '/images/odiyar/mahrora-terraced-hills.webp',
    alt: 'Terraced farmstead slopes of Mahrora Village surrounding Odiyar House',
    aspect: '3/2',
    caption: 'Terraced farmsteads of Mahrora',
    category: 'Birding & Trails',
  },

  // Birding & Trails
  nainaDeviTrail: {
    id: 'naina-devi-trail',
    localSrc: '/images/odiyar/mahrora-terraced-hills.webp',
    fallbackSrc: '/images/odiyar/mahrora-terraced-hills.webp',
    alt: 'Forested hillside trails of Mahrora Village bordering Naina Devi Bird Conservation Reserve',
    aspect: '3/2',
    caption: 'Naina Devi Conservation Reserve border',
    category: 'Birding & Trails',
  },
  himalayanBirds: {
    id: 'himalayan-birds-1',
    localSrc: '/images/odiyar/blue-door-bedroom.webp',
    fallbackSrc: '/images/odiyar/blue-door-bedroom.webp',
    alt: 'Odiyar House interior looking out toward the signature blue door and timber beams',
    aspect: '3/2',
    caption: 'Inside Odiyar House',
    category: 'Interiors',
  },
};

// Curated 9-photo Masonry Journal set
export const JOURNAL_FRAMES = [
  MEDIA_MANIFEST.homestead2, // Blue Pahadi Door in terracotta wall
  MEDIA_MANIFEST.windowSeat1, // Window seat + stone pillar
  MEDIA_MANIFEST.nainaDeviTrail, // Mahrora terraced hills
  MEDIA_MANIFEST.craftStoneMasonry, // Exterior stone + marigolds
  MEDIA_MANIFEST.cedarBalcony1, // Sunlit balcony bedroom
  MEDIA_MANIFEST.windowSeat2, // Window seat teapot
  MEDIA_MANIFEST.craftTimberJoinery, // Exterior balcony ridge
  MEDIA_MANIFEST.cedarBalcony4, // Misty eaves valley
  MEDIA_MANIFEST.windowSeat4, // Timber door mist
];
