import { MEDIA_MANIFEST } from '../data/mediaManifest';
import EditorialImage from './EditorialImage';

const CRAFT_PILLARS = [
  {
    code: '01. The Skeleton',
    title: 'Hillside-Anchored Frame',
    body: 'Stepped along the natural contour of Mahrora Ridge to minimize land disturbance while opening wide, unobstructed sightlines across the Kumaon valley.',
  },
  {
    code: '02. The Skin',
    title: 'Local Stone & Salvaged Timber',
    body: 'Hand-dressed fieldstone masonry paired with seasoned Himalayan deodar and cedar beams salvaged from old regional structures.',
  },
  {
    code: '03. The Envelope',
    title: 'Breathable Mud Plaster',
    body: 'Traditional brick infill sealed with hand-applied natural mud plaster—keeping interiors cool through May afternoons and deeply insulated in winter.',
  },
];

export default function ArchitecturalCraft() {
  return (
    <section id="the-craft" className="bg-[#F6F2EA] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Philosophy */}
          <div className="lg:col-span-5">
            <p className="font-tech-mono text-[#8C4A32]">Architectural Craft</p>
            <h2 className="font-editorial-serif mt-3 text-4xl leading-tight font-normal text-[#1E241E] md:text-5xl">
              The Skeleton, The Skin, The Envelope.
            </h2>
            <p className="mt-5 max-w-[65ch] text-base text-[#5A6158]">
              Odiyar House was raised slowly with local masons and carpenters, honouring Kumaoni
              vernacular building wisdom rather than importing concrete into the hills.
            </p>

            <div className="mt-10 space-y-8 border-t border-[#1E241E]/15 pt-8">
              {CRAFT_PILLARS.map((pillar) => (
                <article key={pillar.code}>
                  <p className="font-tech-mono text-[#3B5B78]">{pillar.code}</p>
                  <h3 className="font-editorial-serif mt-1 text-2xl font-medium text-[#1E241E]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#5A6158]">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Asymmetric 3-Photo Staggered Triptych */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            <div className="col-span-7 pt-6">
              <EditorialImage
                media={MEDIA_MANIFEST.craftTimberJoinery}
                className="rounded-sm shadow-sm"
                imgClassName="hover:scale-[1.03]"
              />
              <p className="font-tech-mono mt-2.5 text-[#5A6158]">
                {MEDIA_MANIFEST.craftTimberJoinery.caption}
              </p>
            </div>

            <div className="col-span-5">
              <EditorialImage
                media={MEDIA_MANIFEST.craftStoneMasonry}
                className="rounded-sm shadow-sm"
                imgClassName="hover:scale-[1.03]"
              />
              <p className="font-tech-mono mt-2.5 text-[#5A6158]">
                {MEDIA_MANIFEST.craftStoneMasonry.caption}
              </p>
            </div>

            <div className="col-span-8 col-start-3 -mt-6 md:-mt-10">
              <div className="border-4 border-[#F6F2EA] bg-[#F6F2EA] shadow-md">
                <EditorialImage
                  media={MEDIA_MANIFEST.craftMudPlaster}
                  className="rounded-sm"
                  imgClassName="hover:scale-[1.03]"
                />
              </div>
              <p className="font-tech-mono mt-2.5 text-[#5A6158]">
                {MEDIA_MANIFEST.craftMudPlaster.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
