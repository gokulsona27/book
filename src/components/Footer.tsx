interface FooterProps {
  onOpenConsignment: () => void;
  onOpenBag: () => void;
}

export function Footer({ onOpenConsignment, onOpenBag }: FooterProps) {
  return (
    <footer className="bg-[#12100E] py-16 text-[#A99E90]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F4EFE6]/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="font-serif text-[1.6rem] font-semibold tracking-[0.02em] text-[#F4EFE6]"
            >
              Alder &amp; Folio
            </a>
            <p className="mt-3 max-w-sm text-[14px] leading-[1.65] text-[#9A8F80]">
              Independent fine press and rare bookshop devoted to archival clothbound editions,
              architectural monographs, and literary stewardship.
            </p>
            <p className="mt-4 text-[13px] text-[#BFB5A6]">
              14 Thistle Street, Edinburgh EH2 1EN · By appointment in Bloomsbury, London
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-medium tracking-[0.05em] text-[#E8E0D2]">
              Bookshop
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <a href="#catalog" className="transition-colors hover:text-[#F4EFE6]">
                  Featured Editions
                </a>
              </li>
              <li>
                <a href="#archive" className="transition-colors hover:text-[#F4EFE6]">
                  Complete Archive
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
                >
                  Shopping Bag
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-medium tracking-[0.05em] text-[#E8E0D2]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <button
                  type="button"
                  onClick={onOpenConsignment}
                  className="cursor-pointer transition-colors hover:text-[#F4EFE6]"
                >
                  Sell a Volume
                </button>
              </li>
              <li>
                <a href="#bookbinding" className="transition-colors hover:text-[#F4EFE6]">
                  Bindery Standards
                </a>
              </li>
              <li>
                <a href="#reading-room" className="transition-colors hover:text-[#F4EFE6]">
                  Quarterly Dispatch
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-medium tracking-[0.05em] text-[#E8E0D2]">
              Hours &amp; Correspondence
            </h3>
            <ul className="mt-4 space-y-2 text-[13.5px] tabular-nums">
              <li>Tue – Sat: 10:00 – 18:30</li>
              <li>Sun: 12:00 – 17:00</li>
              <li>desk@alderandfolio.com</li>
              <li>+44 (0)131 555 0194</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-[12.5px] text-[#847A6E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Alder &amp; Folio Ltd. All rights reserved.</p>
          <p>Courtesy codes: FOLIO10 · FIRST15</p>
        </div>
      </div>
    </footer>
  );
}
