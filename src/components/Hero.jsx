import { motion } from 'framer-motion';
import { MEDIA_MANIFEST } from '../data/mediaManifest';
import EditorialImage from './EditorialImage';

export default function Hero({ onOpenBooking }) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#1A211B] text-[#F6F2EA]"
    >
      {/* Full-bleed architectural facade with subtle slow-zoom Ken Burns motion */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <EditorialImage
          media={MEDIA_MANIFEST.heroFacade}
          eager
          aspectRatio="auto"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A211B]/90 via-[#1A211B]/35 to-[#1A211B]/30" />
      </motion.div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-14 md:px-10 md:pb-20">
        <p className="font-tech-mono mb-4 text-[#EBE4D6]/90">
          MAHRORA VILLAGE • BAGAR, PANGOT • 1,980M ELEVATION
        </p>

        <h1 className="font-editorial-serif max-w-4xl text-4xl leading-[1.06] font-normal text-[#F6F2EA] sm:text-6xl md:text-7xl">
          Built of Stone, Salvaged Timber, and Unhurried Mountain Light.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EBE4D6]/90 md:text-lg">
          Pahadon Wala Ghar — a family-built Kumaoni homestead on the quiet edge of the Naina Devi
          Bird Conservation Reserve, where days move to oak-forest mist and woodsmoke.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="rounded-full bg-[#F6F2EA] px-7 py-3 text-xs font-medium tracking-wider text-[#1E241E] uppercase transition-colors hover:bg-[#EBE4D6]"
          >
            Reserve a Stay
          </button>
          <a
            href="#the-craft"
            className="rounded-full border border-[#F6F2EA]/35 px-7 py-3 text-xs font-medium tracking-wider text-[#F6F2EA] uppercase transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA]/10"
          >
            Explore the Architecture
          </a>
        </div>

        {/* Quick-Stat Bar */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#F6F2EA]/20 pt-6 sm:grid-cols-3">
          <div>
            <p className="font-tech-mono text-[#EBE4D6]/70">Distance</p>
            <p className="mt-1 text-sm font-medium text-[#F6F2EA]">29 Mins from Nainital</p>
          </div>
          <div>
            <p className="font-tech-mono text-[#EBE4D6]/70">Sanctuary</p>
            <p className="mt-1 text-sm font-medium text-[#F6F2EA]">
              Naina Devi Bird Reserve Border
            </p>
          </div>
          <div>
            <p className="font-tech-mono text-[#EBE4D6]/70">Guest Rating</p>
            <p className="mt-1 text-sm font-medium text-[#F6F2EA]">5.0 ★ Google Rated</p>
          </div>
        </div>
      </div>
    </section>
  );
}
