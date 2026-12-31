import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface ReadingRoomSectionProps {
  consignmentCount: number;
  onOpenConsignment: () => void;
}

export function ReadingRoomSection({
  consignmentCount,
  onOpenConsignment,
}: ReadingRoomSectionProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      id="reading-room"
      className="border-b border-[#F4EFE6]/10 bg-[#1A1613] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Consign or sell books */}
          <div className="flex flex-col justify-between border-b border-[#F4EFE6]/10 pb-10 lg:col-span-6 lg:border-b-0 lg:border-r lg:pr-14 lg:pb-0">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[#C8A464]">Private Acquisitions</p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] font-medium text-[#F4EFE6] text-balance">
                Selling a rare volume or personal library?
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-[#C7BDB0]">
                Our specialist desk acquires fine press editions, signed modern firsts, and
                out-of-print architectural monographs. Submit details for a written appraisal within
                forty-eight hours—no listing fees or auction delays.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenConsignment}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#C8A464] px-5 py-2.5 text-[13.5px] font-semibold text-[#12100E] transition-colors hover:bg-[#D7B87E] whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <span>Submit a Book for Sale</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {consignmentCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenConsignment}
                  className="cursor-pointer text-[13px] text-[#D7B87E] underline underline-offset-4 hover:text-[#F4EFE6] tabular-nums"
                >
                  View {consignmentCount} submitted{' '}
                  {consignmentCount === 1 ? 'appraisal' : 'appraisals'}
                </button>
              )}
            </div>
          </div>

          {/* Right: Seasonal Folio Dispatch */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-[13px] tracking-[0.06em] text-[#C8A464]">Quarterly Dispatch</p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] font-medium text-[#F4EFE6] text-balance">
                Receive notes before each numbered printing.
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-[#C7BDB0]">
                One letter each season announcing newly bound editions, exhibition readings, and
                private reserve openings. Subscribers receive early access with courtesy code{' '}
                <span className="font-medium text-[#E8E0D2]">FOLIO10</span>.
              </p>
            </div>

            <div className="mt-8">
              {subscribed ? (
                <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#C8A464]/45 bg-[#12100E] px-4 py-3 text-[14px] text-[#E8E0D2]">
                  <Check className="h-4 w-4 text-[#C8A464]" aria-hidden="true" />
                  <span>You are on the seasonal dispatch ledger. Thank you for joining us.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.name@domain.com"
                    aria-label="Email address for quarterly dispatch"
                    className="flex-1 rounded-sm border border-[#F4EFE6]/18 bg-[#12100E] px-4 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#847A6E] focus:border-[#C8A464] focus:outline-none min-h-[42px]"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-sm border border-[#C8A464] px-5 py-2.5 text-[13.5px] font-medium text-[#D7B87E] transition-colors hover:bg-[#C8A464] hover:text-[#12100E] whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
