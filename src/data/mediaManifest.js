/**
 * Centralized Media Manifest for Odiyar House and Farms (@odiyarhouse)
 * Maps local Instagram exports in /images/odiyar/<filename> with
 * aspect-ratio-matched high-resolution fallbacks so every frame renders
 * crisply out-of-the-box before local JPEGs are dropped in.
 */

export const MEDIA_MANIFEST = {
  heroFacade: {
    id: 'hero-facade',
    localSrc: '/images/odiyar/hero-stone-facade.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=2000&q=85',
    alt: 'Odiyar House pitched bamboo-matting roof, timber balcony, and local stone facade framed by marigolds at 1,980m',
    aspect: '16/9',
    caption: 'Mahrora Village, Bagar — 1,980m elevation',
    category: 'Architecture',
  },

  // Architectural Craft Triptych (3 staggered frames)
  craftTimberJoinery: {
    id: 'timber-roof-craft',
    localSrc: '/images/odiyar/craft-timber-deck-build.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    alt: 'Local craftsmen laying salvaged Himalayan timber balcony planks beside the stone masonry wall at Odiyar House',
    aspect: '4/5',
    caption: 'Salvaged deodar & cedar joinery',
    category: 'Architecture',
  },
  craftStoneMasonry: {
    id: 'stone-masonry-wall',
    localSrc: '/images/odiyar/craft-envelope-ridge.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Three-gabled roof, hand-dressed stone masonry, and brick infill envelope against the forested Pangot ridge',
    aspect: '3/4',
    caption: 'Hand-dressed local stone masonry',
    category: 'Architecture',
  },
  craftMudPlaster: {
    id: 'mud-plaster-room-1',
    localSrc: '/images/odiyar/mud-plaster-room-1.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Hand-applied natural mud plaster interior wall catching warm afternoon mountain light',
    aspect: '4/5',
    caption: 'Breathable natural mud plaster envelope',
    category: 'Interiors',
  },

  // Living Spaces: Cedar Balcony Rooms (4 frames)
  cedarBalcony1: {
    id: 'kath-kuni-balcony',
    localSrc: '/images/odiyar/balcony-valley-doors.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85',
    alt: 'Double timber doors opening from the mud-plastered room onto the wooden balcony overlooking the Kumaon valley',
    aspect: '4/3',
    caption: 'Timber deck facing the Kumaon valley',
    category: 'Architecture',
  },
  cedarBalcony2: {
    id: 'cedar-bed-linen',
    localSrc: '/images/odiyar/cedar-balcony-interior.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=85',
    alt: 'Cedar Balcony Room interior with natural mud-plastered walls, window seat, and sunlit balcony door',
    aspect: '4/3',
    caption: 'Handloom cotton & mud-plaster warmth',
    category: 'Interiors',
  },
  cedarBalcony3: {
    id: 'cedar-ceiling-detail',
    localSrc: '/images/odiyar/cedar-ceiling-detail.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    alt: 'Reclaimed wood plank ceiling and brass bedside reading lamp',
    aspect: '4/3',
    caption: 'Reclaimed timber ceiling craft',
    category: 'Interiors',
  },
  cedarBalcony4: {
    id: 'cedar-morning-mist',
    localSrc: '/images/odiyar/misty-valley-eaves.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    alt: 'Early morning valley mist drifting past the scalloped bamboo-matting eaves in Pangot',
    aspect: '4/3',
    caption: 'Dawn mist from the upper deck',
    category: 'Slow Mornings',
  },

  // Living Spaces: Window-Seat Sanctuary (4 frames)
  windowSeat1: {
    id: 'window-seat-morning',
    localSrc: '/images/odiyar/wooden-window-seat.webp',
    fallbackSrc:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1400&q=85',
    alt: 'Deep sunlit timber window seat with cushions framed against warm terracotta and mud-plaster walls',
    aspect: '4/3',
    caption: 'Sunlit reading nook in salvaged timber',
    category: 'Interiors',
  },
  windowSeat2: {
    id: 'window-seat-chai',
    localSrc: '/images/odiyar/chai-valley-view.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85',
    alt: 'Steaming cup of Pahadi chai on the wooden sill overlooking terraced hills',
    aspect: '4/3',
    caption: 'First steep at 1,980m',
    category: 'Slow Mornings',
  },
  windowSeat3: {
    id: 'window-seat-books',
    localSrc: '/images/odiyar/window-seat-books.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
    alt: 'Quiet corner with field guides to Himalayan birds and handwoven cushions',
    aspect: '4/3',
    caption: 'Field guides & quiet afternoons',
    category: 'Interiors',
  },
  windowSeat4: {
    id: 'window-seat-dusk',
    localSrc: '/images/odiyar/window-seat-dusk.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85',
    alt: 'Warm lantern glow inside the Window-Seat Sanctuary as dusk settles over Pangot',
    aspect: '4/3',
    caption: 'Dusk settles over Bagar',
    category: 'Slow Mornings',
  },

  // Living Spaces: Full Homestead Buyout (4 frames)
  homestead1: {
    id: 'courtyard-dusk',
    localSrc: '/images/odiyar/courtyard-dusk.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85',
    alt: 'Stone courtyard of Odiyar House lit by warm lanterns at twilight',
    aspect: '4/3',
    caption: 'The stone courtyard at dusk',
    category: 'Architecture',
  },
  homestead2: {
    id: 'blue-pahadi-door',
    localSrc: '/images/odiyar/blue-pahadi-door.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85',
    alt: 'Signature painted Pahadi blue wooden door — Pahadi Pehchaan at Odiyar House',
    aspect: '4/3',
    caption: 'Pahadi Pehchaan — the signature blue door',
    category: 'Architecture',
  },
  homestead3: {
    id: 'homestead-dining',
    localSrc: '/images/odiyar/kumaoni-thali.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Home-cooked Kumaoni thali with local farm greens, madua roti, and bhatt ki churkani',
    aspect: '4/3',
    caption: 'From the Kumaoni kitchen',
    category: 'Slow Mornings',
  },
  homestead4: {
    id: 'homestead-orchard',
    localSrc: '/images/odiyar/homestead-orchard.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Terraced farmstead slopes surrounding Odiyar House in Mahrora Village',
    aspect: '4/3',
    caption: 'Terraced farmsteads of Mahrora',
    category: 'Birding & Trails',
  },

  // Birding & Trails (2 additional frames for 18+ total)
  nainaDeviTrail: {
    id: 'naina-devi-trail',
    localSrc: '/images/odiyar/naina-devi-trail.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Oak and deodar forest trail bordering Naina Devi Bird Conservation Reserve',
    aspect: '3/4',
    caption: 'Naina Devi Conservation Reserve border',
    category: 'Birding & Trails',
  },
  himalayanBirds: {
    id: 'himalayan-birds-1',
    localSrc: '/images/odiyar/himalayan-birds-1.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=85',
    alt: 'Himalayan songbird perched in morning light along the Pangot ridge',
    aspect: '4/5',
    caption: 'Dawn birding with @birdsofpangot',
    category: 'Birding & Trails',
  },
};

// Curated 9-photo Masonry Journal set
export const JOURNAL_FRAMES = [
  MEDIA_MANIFEST.homestead2, // Blue Pahadi Door
  MEDIA_MANIFEST.windowSeat1, // Window seat morning
  MEDIA_MANIFEST.nainaDeviTrail, // Naina Devi trail
  MEDIA_MANIFEST.craftStoneMasonry, // Stone masonry
  MEDIA_MANIFEST.homestead3, // Kumaoni thali
  MEDIA_MANIFEST.himalayanBirds, // Himalayan birds
  MEDIA_MANIFEST.cedarBalcony1, // Kath Kuni balcony
  MEDIA_MANIFEST.windowSeat2, // Chai valley view
  MEDIA_MANIFEST.homestead1, // Courtyard dusk
];
