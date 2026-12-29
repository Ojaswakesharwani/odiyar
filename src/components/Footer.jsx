import { Camera, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="reach-pangot" className="bg-[#1A211B] py-20 text-[#EBE4D6]">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-[#EBE4D6]/15 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-tech-mono text-[#EBE4D6]/60">Reach Pangot</p>
            <h2 className="font-editorial-serif mt-3 text-3xl text-[#F6F2EA] md:text-4xl">
              Odiyar House and Farms
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EBE4D6]/80">
              Mahrora Village, Bagar, Pangot
              <br />
              Nainital, Uttarakhand 263159
            </p>
            <p className="font-tech-mono mt-4 flex items-center gap-2 text-[#EBE4D6]/70">
              <MapPin className="h-3.5 w-3.5" />
              29.4235° N, 79.4214° E • 1,980M
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-tech-mono text-[#EBE4D6]/60">Getting Here</p>
            <ul className="mt-4 space-y-3 text-sm text-[#EBE4D6]/80">
              <li>
                <strong className="font-medium text-[#F6F2EA]">From Nainital:</strong> 29 mins
                via Kilbury–Pangot forest road.
              </li>
              <li>
                <strong className="font-medium text-[#F6F2EA]">From Kathgodam:</strong> 1 hr 45
                mins scenic hill ascent (pickup available).
              </li>
              <li>
                <strong className="font-medium text-[#F6F2EA]">From Pantnagar Airport:</strong>{' '}
                2 hrs 30 mins.
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-tech-mono text-[#EBE4D6]/60">Connect</p>
            <a
              href="https://www.instagram.com/odiyarhouse/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-[#F6F2EA] hover:underline"
            >
              <Camera className="h-4 w-4" />
              @odiyarhouse
            </a>
            <p className="mt-3 text-xs text-[#EBE4D6]/60">
              Bordering the Naina Devi Himalayan Bird Conservation Reserve.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-tech-mono text-[#EBE4D6]/50">
            © {new Date().getFullYear()} Odiyar House and Farms • Pahadon Wala Ghar
          </p>
          <p className="font-tech-mono text-[#EBE4D6]/60">
            Managed &amp; Curated by{' '}
            <a
              href="https://buddyinhills.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[#F6F2EA] underline decoration-[#EBE4D6]/30 underline-offset-4 hover:decoration-[#F6F2EA]"
            >
              Buddy in Hills
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
