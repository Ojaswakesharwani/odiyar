import { MEDIA_MANIFEST } from '../data/mediaManifest';
import EditorialImage from './EditorialImage';

export default function BirdingAndKitchen({ onOpenBooking }) {
  return (
    <section id="birding-table" className="bg-[#EBE4D6] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          {/* Left: Birding at 1,980m */}
          <article className="space-y-6">
            <EditorialImage
              media={MEDIA_MANIFEST.nainaDeviTrail}
              aspectRatio="4/3"
              className="rounded-sm"
            />
            <div>
              <p className="font-tech-mono text-[#3B5B78]">Naina Devi Bird Conservation Reserve</p>
              <h2 className="font-editorial-serif mt-2 text-3xl font-normal text-[#1E241E] md:text-4xl">
                Dawn Walks with @birdsofpangot
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#5A6158]">
                Step directly from the homestead onto oak and rhododendron trails. Our resident
                naturalists guide quiet early-morning walks in search of Koklass pheasant,
                rufous-bellied woodpeckers, and over 250 Himalayan bird species.
              </p>
            </div>
          </article>

          {/* Right: The Kumaoni Kitchen & Transfers */}
          <article className="space-y-6">
            <EditorialImage
              media={MEDIA_MANIFEST.homestead3}
              aspectRatio="4/3"
              className="rounded-sm"
            />
            <div>
              <p className="font-tech-mono text-[#8C4A32]">The Kumaoni Kitchen</p>
              <h2 className="font-editorial-serif mt-2 text-3xl font-normal text-[#1E241E] md:text-4xl">
                Farm Produce, Madua Roti &amp; Slow Hearths
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#5A6158]">
                Home-cooked Pahadi meals prepared fresh from Mahrora village terraces—bhatt ki
                churkani, seasonal greens, wood-fired rotis, and mountain honey. We also
                coordinate private pickups from Nainital (29 mins) and Kathgodam railway station.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-5 rounded-full border border-[#1E241E] px-6 py-2.5 text-xs font-medium tracking-wider text-[#1E241E] uppercase transition-colors hover:bg-[#1E241E] hover:text-[#F6F2EA]"
              >
                Add Birding or Meal Plan to Stay
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
