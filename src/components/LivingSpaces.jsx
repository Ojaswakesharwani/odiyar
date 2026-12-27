import { useState } from 'react';
import { MEDIA_MANIFEST } from '../data/mediaManifest';
import EditorialImage from './EditorialImage';

const SPACES = [
  {
    id: 'cedar-balcony',
    name: 'The Cedar Balcony Rooms',
    subtitle: 'Hand-plastered mud walls & reclaimed timber decks',
    description:
      'Wake to mist drifting through oak canopies. Each room pairs breathable natural mud walls and reclaimed wood ceilings with private or shared timber balconies facing the Kumaon valley.',
    specs: ['2 Guests • King / Twin', 'Private Timber Deck', 'Mud-Plaster Thermal Walls'],
    photos: [
      MEDIA_MANIFEST.cedarBalcony1,
      MEDIA_MANIFEST.cedarBalcony2,
      MEDIA_MANIFEST.cedarBalcony3,
      MEDIA_MANIFEST.cedarBalcony4,
    ],
  },
  {
    id: 'window-seat',
    name: 'The Window-Seat Sanctuary',
    subtitle: 'Deep sunlit reading nooks in salvaged timber',
    description:
      'Designed around a deep, cushioned timber bay window where morning chai, field guides to Himalayan birds, and long quiet afternoons come naturally.',
    specs: ['2 Guests • Valley Aspect', 'Built-in Reading Bay', 'Handloom Cotton Linens'],
    photos: [
      MEDIA_MANIFEST.windowSeat1,
      MEDIA_MANIFEST.windowSeat2,
      MEDIA_MANIFEST.windowSeat3,
      MEDIA_MANIFEST.windowSeat4,
    ],
  },
  {
    id: 'full-homestead',
    name: 'Full Homestead Buyout',
    subtitle: 'Intimate gatherings, artist residencies & birding groups',
    description:
      'Reserve the entire stone-and-timber homestead, including the lantern-lit courtyard, terraced farmstead slopes, and dedicated Kumaoni kitchen.',
    specs: ['Up to 8–10 Guests', 'Exclusive Courtyard & Kitchen', 'Custom Birding & Farm Meals'],
    photos: [
      MEDIA_MANIFEST.homestead1,
      MEDIA_MANIFEST.homestead2,
      MEDIA_MANIFEST.homestead3,
      MEDIA_MANIFEST.homestead4,
    ],
  },
];

export default function LivingSpaces({ onReserveSpace }) {
  const [activeId, setActiveId] = useState(SPACES[0].id);
  const activeSpace = SPACES.find((s) => s.id === activeId) || SPACES[0];

  return (
    <section id="living-spaces" className="bg-[#EBE4D6] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-tech-mono text-[#8C4A32]">Living Spaces</p>
            <h2 className="font-editorial-serif mt-3 text-4xl leading-tight font-normal text-[#1E241E] md:text-5xl">
              Rooms Shaped by Timber &amp; Mist.
            </h2>
          </div>

          {/* Space Tabs */}
          <div
            role="tablist"
            aria-label="Living spaces"
            className="flex flex-wrap gap-2"
          >
            {SPACES.map((space) => {
              const isSelected = space.id === activeId;
              return (
                <button
                  key={space.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(space.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors ${
                    isSelected
                      ? 'bg-[#1E241E] text-[#F6F2EA]'
                      : 'border border-[#1E241E]/20 bg-transparent text-[#1E241E] hover:border-[#1E241E]/50'
                  }`}
                >
                  {space.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Room Lookbook */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Room Details */}
          <div className="lg:col-span-4">
            <p className="font-tech-mono text-[#3B5B78]">{activeSpace.subtitle}</p>
            <h3 className="font-editorial-serif mt-2 text-3xl font-medium text-[#1E241E]">
              {activeSpace.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#5A6158]">
              {activeSpace.description}
            </p>

            <ul className="mt-6 space-y-2 border-t border-[#1E241E]/15 pt-5">
              {activeSpace.specs.map((spec) => (
                <li key={spec} className="font-tech-mono text-[#1E241E]">
                  — {spec}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onReserveSpace(activeSpace.name)}
              className="mt-8 rounded-full bg-[#8C4A32] px-6 py-3 text-xs font-medium tracking-wider text-[#F6F2EA] uppercase transition-colors hover:bg-[#1E241E]"
            >
              Request {activeSpace.name}
            </button>
          </div>

          {/* 4-Photo Lookbook Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {activeSpace.photos.map((photo) => (
              <figure key={photo.id} className="group">
                <EditorialImage
                  media={photo}
                  aspectRatio="4/3"
                  className="rounded-sm"
                  imgClassName="group-hover:scale-[1.03]"
                />
                <figcaption className="font-tech-mono mt-2 text-[#5A6158]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
