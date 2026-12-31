import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { formatCurrency } from '../data/books';
import type { ConsignmentSubmission } from '../types';

interface ConsignmentDrawerProps {
  open: boolean;
  submissions: ConsignmentSubmission[];
  onClose: () => void;
  onSubmit: (submission: ConsignmentSubmission) => void;
}

export function ConsignmentDrawer({
  open,
  submissions,
  onClose,
  onSubmit,
}: ConsignmentDrawerProps) {
  const [tab, setTab] = useState<'form' | 'history'>('form');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [condition, setCondition] = useState<ConsignmentSubmission['condition']>('Near Fine');
  const [askingPrice, setAskingPrice] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record: ConsignmentSubmission = {
      id: `AP-${Math.floor(210 + Math.random() * 780)}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      title: title.trim(),
      author: author.trim(),
      year: year.trim() || 'Unknown',
      condition,
      askingPrice: Number(askingPrice) || 0,
      sellerName: sellerName.trim(),
      sellerEmail: sellerEmail.trim(),
      notes: notes.trim(),
      status: 'Under Review',
    };
    onSubmit(record);
    setTitle('');
    setAuthor('');
    setYear('');
    setAskingPrice('');
    setNotes('');
    setSubmittedSuccess(true);
    window.setTimeout(() => setSubmittedSuccess(false), 3500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sell or consign a book"
      className="fixed inset-0 z-50"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0A0806]/78 backdrop-blur-sm"
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-[#F4EFE6]/14 bg-[#161310] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 px-6 py-5">
          <div>
            <h2 className="font-serif text-[1.6rem] font-medium text-[#F4EFE6]">
              Sell or Consign a Book
            </h2>
            <p className="text-[12.5px] text-[#A99E90]">
              Direct appraisal response within 48 hours
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consignment desk"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#F4EFE6]/15 text-[#E8E0D2] hover:border-[#C8A464] hover:text-[#D7B87E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Clean tabs */}
        <div className="flex border-b border-[#F4EFE6]/10 px-6">
          <button
            type="button"
            onClick={() => setTab('form')}
            className={`cursor-pointer border-b-2 py-3 pr-5 text-[13px] font-medium transition-colors ${
              tab === 'form'
                ? 'border-[#C8A464] text-[#F4EFE6]'
                : 'border-transparent text-[#9A8F80] hover:text-[#E8E0D2]'
            }`}
          >
            New Appraisal Request
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`cursor-pointer border-b-2 py-3 px-4 text-[13px] font-medium transition-colors tabular-nums ${
              tab === 'history'
                ? 'border-[#C8A464] text-[#F4EFE6]'
                : 'border-transparent text-[#9A8F80] hover:text-[#E8E0D2]'
            }`}
          >
            Submitted ({submissions.length})
          </button>
        </div>

        <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-6">
          {tab === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submittedSuccess && (
                <div className="flex items-center gap-2 border border-[#C8A464]/50 bg-[#12100E] px-4 py-3 text-[13px] text-[#D7B87E]">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appraisal logged. Our acquisitions desk will follow up shortly.</span>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Book Title</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Principles of Timber Joinery"
                  className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Author</label>
                  <input
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Author name"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">
                    Publication Year
                  </label>
                  <input
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="e.g. 1924"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Condition</label>
                  <select
                    value={condition}
                    onChange={(e) =>
                      setCondition(e.target.value as ConsignmentSubmission['condition'])
                    }
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3 py-2.5 text-[14px] text-[#F4EFE6] focus:border-[#C8A464] focus:outline-none"
                  >
                    <option value="Fine">Fine (As New)</option>
                    <option value="Near Fine">Near Fine</option>
                    <option value="Very Good">Very Good</option>
                    <option value="Good">Good (Reading Copy)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">
                    Expected Price (USD)
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={askingPrice}
                    onChange={(e) => setAskingPrice(e.target.value)}
                    placeholder="250"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Your Name</label>
                  <input
                    required
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Email</label>
                  <input
                    required
                    type="email"
                    value={sellerEmail}
                    onChange={(e) => setSellerEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">
                  Binding, Signatures &amp; Provenance Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe dust jacket state, inscriptions, publisher, or slipcase..."
                  className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-sm bg-[#C8A464] py-3 text-[14px] font-semibold text-[#12100E] transition-colors hover:bg-[#D7B87E] min-h-[44px]"
              >
                Submit for Valuation
              </button>
            </form>
          ) : submissions.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-[1.45rem] text-[#F4EFE6]">No submissions yet.</p>
              <p className="mt-2 text-[14px] text-[#A99E90]">
                Submit a volume using the appraisal form to track your offer requests here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.map((item) => (
                <article key={item.id} className="border border-[#F4EFE6]/12 bg-[#12100E] p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[1.2rem] text-[#F4EFE6]">{item.title}</h3>
                    <span className="text-[12px] text-[#D7B87E]">{item.status}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#BFB5A6]">
                    {item.author} · {item.year} · {item.condition}
                  </p>
                  {item.notes && (
                    <p className="mt-2.5 text-[13px] leading-[1.55] text-[#9A8F80]">
                      {item.notes}
                    </p>
                  )}
                  <div className="mt-3 flex items-center justify-between border-t border-[#F4EFE6]/8 pt-2.5 text-[12.5px]">
                    <span className="text-[#9A8F80] tabular-nums">
                      Ref {item.id} · {item.submittedAt}
                    </span>
                    <span className="font-semibold text-[#F4EFE6] tabular-nums">
                      Ask {formatCurrency(item.askingPrice)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
