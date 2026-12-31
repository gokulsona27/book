import { CRAFT_IMAGE, TESTIMONIALS } from '../data/books';

export function CraftSection() {
  return (
    <section id="bookbinding" className="border-b border-[#F4EFE6]/10 bg-[#12100E] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Balanced 2-column craftsmanship split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="overflow-hidden border border-[#F4EFE6]/10 bg-[#1A1613] lg:col-span-6">
            <img
              src={CRAFT_IMAGE}
              alt="Master bookbinder stitching cream cotton paper signatures with waxed linen thread at a wooden workbench"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[#C8A464]">The Bindery</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.09] font-medium text-[#F4EFE6] text-balance">
                Sewn in signatures to open flat for generations.
              </h2>

              <p className="mt-6 text-[15.5px] leading-[1.72] text-[#CFC5B8]">
                Every title in our catalog rejects glued paperbacks and bleached wood-pulp stock.
                Working alongside independent binderies in Edinburgh, Milan, and Oxford, we print in
                small batches designed to age into warm patinas rather than yellow or crack.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#F4EFE6]/10 pt-7 sm:grid-cols-2">
                <div>
                  <dt className="text-[12px] tracking-[0.04em] text-[#C8A464]">Paper Stock</dt>
                  <dd className="mt-1 text-[14.5px] leading-[1.55] text-[#E8E0D2]">
                    110–150gsm acid-free Munken Pure &amp; Hahnemuhle archival rag sheets
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] tracking-[0.04em] text-[#C8A464]">Binding Method</dt>
                  <dd className="mt-1 text-[14.5px] leading-[1.55] text-[#E8E0D2]">
                    Smyth-sewn linen thread signatures with braided cotton head-bands
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] tracking-[0.04em] text-[#C8A464]">Cover Cloth</dt>
                  <dd className="mt-1 text-[14.5px] leading-[1.55] text-[#E8E0D2]">
                    Woven European buckram stamped with heated brass foil dies
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] tracking-[0.04em] text-[#C8A464]">Packaging</dt>
                  <dd className="mt-1 text-[14.5px] leading-[1.55] text-[#E8E0D2]">
                    Acid-free glassine dust jacket, double-walled archival transit box
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#F4EFE6]/10 pt-6">
              <div>
                <p className="font-serif text-[2rem] font-medium leading-none text-[#F4EFE6] tabular-nums">
                  140+
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#A99E90]">Years archival rating</p>
              </div>
              <div>
                <p className="font-serif text-[2rem] font-medium leading-none text-[#F4EFE6] tabular-nums">
                  500
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#A99E90]">Max copies per numbered run</p>
              </div>
              <div>
                <p className="font-serif text-[2rem] font-medium leading-none text-[#F4EFE6] tabular-nums">
                  48 hrs
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#A99E90]">Consignment valuation turnaround</p>
              </div>
            </div>
          </div>
        </div>

        {/* Adjacent collector & curator endorsements */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#F4EFE6]/10 pt-14 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="flex flex-col justify-between">
              <blockquote className="font-serif text-[1.18rem] leading-[1.55] text-[#E8E0D2]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-[#F4EFE6]/10 pt-4 text-[13px]">
                <span className="font-medium text-[#F4EFE6]">{item.name}</span>
                <span className="mx-1.5 text-[#C8A464]/70" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#A99E90]">
                  {item.role}, {item.organization}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
