import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Gift, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  GIFT_WRAP_FEE,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  formatCurrency,
} from '../data/books';
import type { Book, CartItem, EditionFormat, OrderRecord } from '../types';
import { ClothCoverPlate } from './ClothCoverPlate';

interface BagDrawerProps {
  open: boolean;
  books: Book[];
  items: CartItem[];
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateQty: (bookId: string, format: EditionFormat, delta: number) => void;
  onRemoveItem: (bookId: string, format: EditionFormat) => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

type DrawerView = 'bag' | 'checkout' | 'confirmation' | 'orders';

export function BagDrawer({
  open,
  books,
  items,
  orders,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
}: BagDrawerProps) {
  const [view, setView] = useState<DrawerView>('bag');
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  // Checkout customer fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');

  useEffect(() => {
    if (!open) {
      setView('bag');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const resolvedItems = items
    .map((item) => {
      const book = books.find((b) => b.id === item.bookId);
      const edition = book?.editions.find((e) => e.format === item.format);
      if (!book || !edition) return null;
      return { ...item, book, edition };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.edition.price * entry.quantity,
    0
  );
  const promoInfo = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const discount = promoInfo ? Math.round(subtotal * promoInfo.rate * 100) / 100 : 0;
  const shippingFee =
    resolvedItems.length === 0 || subtotal - discount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const giftWrapFee = giftWrap && resolvedItems.length > 0 ? GIFT_WRAP_FEE : 0;
  const total = Math.max(0, subtotal - discount + shippingFee + giftWrapFee);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
  const freeShipPct = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoMessage(`${PROMO_CODES[code].label} applied.`);
    } else {
      setPromoMessage('Code not recognized. Try FOLIO10 or FIRST15.');
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (resolvedItems.length === 0) return;

    const orderNum = `AF-${Math.floor(1040 + Math.random() * 8900)}`;
    const record: OrderRecord = {
      id: orderNum,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: resolvedItems.map((entry) => ({
        bookId: entry.bookId,
        title: entry.book.title,
        author: entry.book.author,
        format: entry.format,
        quantity: entry.quantity,
        unitPrice: entry.edition.price,
      })),
      subtotal,
      discount,
      giftWrapFee,
      shippingFee,
      total,
      giftNote: giftWrap && giftNote.trim() ? giftNote.trim() : undefined,
      promoApplied: appliedPromo ?? undefined,
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        paymentMethod,
      },
    };

    onCompleteOrder(record);
    setConfirmedOrder(record);
    setAppliedPromo(null);
    setPromoInput('');
    setPromoMessage(null);
    setGiftWrap(false);
    setGiftNote('');
    setView('confirmation');
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Shopping bag" className="fixed inset-0 z-50">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0A0806]/78 backdrop-blur-sm"
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-[#F4EFE6]/14 bg-[#161310] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 px-6 py-5">
          <div className="flex items-center gap-3">
            {(view === 'checkout' || view === 'orders') && (
              <button
                type="button"
                onClick={() => setView('bag')}
                aria-label="Back to shopping bag"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-[#BFB5A6] hover:bg-[#F4EFE6]/8 hover:text-[#F4EFE6]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif text-[1.6rem] font-medium text-[#F4EFE6]">
              {view === 'bag' && `Shopping Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {view === 'checkout' && 'Complete Order'}
              {view === 'confirmation' && 'Order Confirmed'}
              {view === 'orders' && `Order History (${orders.length})`}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {view === 'bag' && orders.length > 0 && (
              <button
                type="button"
                onClick={() => setView('orders')}
                className="cursor-pointer px-2.5 py-1.5 text-[12.5px] text-[#D7B87E] underline underline-offset-4 hover:text-[#F4EFE6]"
              >
                Orders
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#F4EFE6]/15 text-[#E8E0D2] transition-colors hover:border-[#C8A464] hover:text-[#D7B87E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-6">
          {view === 'bag' && (
            <>
              {resolvedItems.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-serif text-[1.5rem] text-[#F4EFE6]">Your bag is empty.</p>
                  <p className="mt-2 text-[14px] text-[#A99E90]">
                    Explore clothbound editions, signed slipcases, and archival monographs.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 cursor-pointer rounded-sm bg-[#C8A464] px-5 py-2.5 text-[13.5px] font-semibold text-[#12100E] hover:bg-[#D7B87E]"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Free insured shipping meter */}
                  <div className="border-b border-[#F4EFE6]/10 pb-5">
                    <p className="text-[13px] text-[#D2C9BC] tabular-nums">
                      {remainingForFreeShip === 0
                        ? 'Your order qualifies for complimentary insured courier shipping.'
                        : `Add ${formatCurrency(remainingForFreeShip)} more for complimentary insured shipping.`}
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#2B241E]">
                      <div
                        className="h-full bg-[#C8A464] transition-transform duration-300 origin-left"
                        style={{ transform: `scaleX(${freeShipPct / 100})` }}
                      />
                    </div>
                  </div>

                  {/* Line items */}
                  <ul className="divide-y divide-[#F4EFE6]/10">
                    {resolvedItems.map(({ book, edition, format, quantity }) => (
                      <li key={`${book.id}-${format}`} className="flex gap-4 py-4 first:pt-0">
                        <div className="h-[92px] w-[70px] shrink-0 overflow-hidden border border-[#F4EFE6]/10 bg-[#12100E]">
                          <ClothCoverPlate book={book} compact className="h-full w-full" />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-serif text-[1.15rem] leading-tight text-[#F4EFE6]">
                                {book.title}
                              </h3>
                              <p className="mt-0.5 text-[12.5px] text-[#A99E90]">
                                {book.author} · {format}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(book.id, format)}
                              aria-label={`Remove ${book.title}`}
                              className="cursor-pointer p-1 text-[#8F8476] hover:text-[#F4EFE6]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-sm border border-[#F4EFE6]/15 bg-[#12100E]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(book.id, format, -1)}
                                aria-label={`Decrease quantity of ${book.title}`}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#E8E0D2] hover:text-[#D7B87E]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-[13px] text-[#F4EFE6] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(book.id, format, 1)}
                                aria-label={`Increase quantity of ${book.title}`}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#E8E0D2] hover:text-[#D7B87E]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-[14px] font-medium text-[#F4EFE6] tabular-nums">
                              {formatCurrency(edition.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Gift wrap & inscription */}
                  <div className="border-t border-[#F4EFE6]/10 pt-5">
                    <label className="flex cursor-pointer items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={giftWrap}
                          onChange={(e) => setGiftWrap(e.target.checked)}
                          className="mt-1 h-4 w-4 accent-[#C8A464]"
                        />
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#F4EFE6]">
                            <Gift className="h-3.5 w-3.5 text-[#C8A464]" aria-hidden="true" />
                            Archival Linen Gift Wrap &amp; Bookplate
                          </span>
                          <span className="mt-0.5 block text-[12px] text-[#9A8F80]">
                            Wrapped in cotton paper with wax seal and handwritten card
                          </span>
                        </div>
                      </div>
                      <span className="text-[13px] text-[#E8E0D2] tabular-nums">
                        +{formatCurrency(GIFT_WRAP_FEE)}
                      </span>
                    </label>

                    {giftWrap && (
                      <textarea
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        rows={2}
                        placeholder="Optional inscription for the bookplate..."
                        aria-label="Gift inscription note"
                        className="mt-3 w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3 py-2 text-[13px] text-[#F4EFE6] placeholder:text-[#847A6E] focus:border-[#C8A464] focus:outline-none"
                      />
                    )}
                  </div>

                  {/* Promo code */}
                  <div className="border-t border-[#F4EFE6]/10 pt-5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Courtesy code (e.g. FOLIO10)"
                        aria-label="Courtesy promo code"
                        className="flex-1 rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3 py-2 text-[13px] text-[#F4EFE6] placeholder:text-[#847A6E] focus:border-[#C8A464] focus:outline-none min-h-[40px]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="cursor-pointer rounded-sm border border-[#F4EFE6]/25 px-4 py-2 text-[13px] font-medium text-[#E8E0D2] transition-colors hover:border-[#C8A464] hover:text-[#D7B87E] whitespace-nowrap min-h-[40px]"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMessage && (
                      <p className="mt-2 text-[12px] text-[#D7B87E]">{promoMessage}</p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {view === 'checkout' && (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <p className="text-[13.5px] text-[#A99E90]">
                Orders ship wrapped in acid-free glassine within two business days.
              </p>

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Full Name</label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Evelyn Hartwell"
                  className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="evelyn@domain.com"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Phone</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 20 7946 0192"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Street Address</label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="28 Queen Anne Street"
                  className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">City</label>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="London"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] text-[#BFB5A6]">Postal Code</label>
                  <input
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="W1G 8HU"
                    className="w-full rounded-sm border border-[#F4EFE6]/15 bg-[#12100E] px-3.5 py-2.5 text-[14px] text-[#F4EFE6] placeholder:text-[#786E62] focus:border-[#C8A464] focus:outline-none"
                  />
                </div>
              </div>

              <fieldset className="pt-2">
                <legend className="mb-2 text-[12.5px] text-[#BFB5A6]">Payment Method</legend>
                <div className="grid grid-cols-2 gap-3">
                  {(['Card', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`cursor-pointer rounded-sm border px-3 py-2.5 text-[13px] font-medium transition-colors ${
                        paymentMethod === method
                          ? 'border-[#C8A464] bg-[#C8A464]/12 text-[#F4EFE6]'
                          : 'border-[#F4EFE6]/15 bg-[#12100E] text-[#BFB5A6] hover:border-[#F4EFE6]/32'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
                {paymentMethod === 'Cash on Delivery' && (
                  <p className="mt-2 text-[12px] text-[#9A8F80]">
                    Pay the courier directly upon receipt. Inspection welcome prior to acceptance.
                  </p>
                )}
              </fieldset>
            </form>
          )}

          {view === 'confirmation' && confirmedOrder && (
            <div className="space-y-6">
              <div className="border border-[#C8A464]/45 bg-[#12100E] p-5">
                <div className="flex items-center gap-2 text-[#D7B87E]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[13px] font-medium">
                    Order #{confirmedOrder.id} Confirmed — Preparing Shipment
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#C7BDB0]">
                  Thank you, {confirmedOrder.customer.fullName}. A receipt copy is logged for{' '}
                  {confirmedOrder.customer.email} and dispatch is scheduled to{' '}
                  {confirmedOrder.customer.city}.
                </p>
              </div>

              <div className="border-t border-[#F4EFE6]/10 pt-5">
                <h3 className="text-[12.5px] font-medium tracking-[0.04em] text-[#C8A464]">
                  Receipt Summary
                </h3>
                <ul className="mt-3 divide-y divide-[#F4EFE6]/8 text-[13.5px]">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.bookId}-${item.format}`}
                      className="flex justify-between gap-4 py-2.5"
                    >
                      <div>
                        <p className="text-[#F4EFE6]">
                          {item.quantity} × {item.title}
                        </p>
                        <p className="text-[12px] text-[#9A8F80]">{item.format}</p>
                      </div>
                      <span className="text-[#E8E0D2] tabular-nums">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-1.5 border-t border-[#F4EFE6]/10 pt-4 text-[13.5px]">
                  {confirmedOrder.discount > 0 && (
                    <div className="flex justify-between text-[#D7B87E]">
                      <span>Courtesy Discount ({confirmedOrder.promoApplied})</span>
                      <span className="tabular-nums">
                        −{formatCurrency(confirmedOrder.discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#BFB5A6]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingFee === 0
                        ? 'Complimentary'
                        : formatCurrency(confirmedOrder.shippingFee)}
                    </span>
                  </div>
                  {confirmedOrder.giftWrapFee > 0 && (
                    <div className="flex justify-between text-[#BFB5A6]">
                      <span>Gift Wrap &amp; Bookplate</span>
                      <span className="tabular-nums">
                        {formatCurrency(confirmedOrder.giftWrapFee)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#F4EFE6]/10 pt-2.5 text-[15px] font-semibold text-[#F4EFE6]">
                    <span>Total ({confirmedOrder.customer.paymentMethod})</span>
                    <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full cursor-pointer rounded-sm bg-[#C8A464] py-3 text-[14px] font-semibold text-[#12100E] hover:bg-[#D7B87E]"
              >
                Continue Browsing
              </button>
            </div>
          )}

          {view === 'orders' && (
            <div className="space-y-5">
              {orders.map((order) => (
                <div key={order.id} className="border border-[#F4EFE6]/12 bg-[#12100E] p-4">
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#F4EFE6]/8 pb-2.5">
                    <span className="font-medium text-[#F4EFE6] tabular-nums">
                      Order #{order.id}
                    </span>
                    <span className="text-[12px] text-[#9A8F80]">{order.createdAt}</span>
                  </div>
                  <ul className="mt-2.5 space-y-1 text-[13px] text-[#C7BDB0]">
                    {order.items.map((item) => (
                      <li
                        key={`${order.id}-${item.bookId}-${item.format}`}
                        className="flex justify-between gap-2"
                      >
                        <span>
                          {item.quantity} × {item.title} ({item.format})
                        </span>
                        <span className="tabular-nums">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center justify-between border-t border-[#F4EFE6]/8 pt-2.5 text-[13px]">
                    <span className="text-[#D7B87E]">Preparing Shipment</span>
                    <span className="font-semibold text-[#F4EFE6] tabular-nums">
                      {formatCurrency(order.total)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Footer Summary for Bag / Checkout */}
        {(view === 'bag' || view === 'checkout') && resolvedItems.length > 0 && (
          <div className="border-t border-[#F4EFE6]/12 bg-[#12100E] px-6 py-5">
            <div className="space-y-1.5 text-[13.5px]">
              <div className="flex justify-between text-[#BFB5A6]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#D7B87E]">
                  <span>Discount ({appliedPromo})</span>
                  <span className="tabular-nums">−{formatCurrency(discount)}</span>
                </div>
              )}
              {giftWrapFee > 0 && (
                <div className="flex justify-between text-[#BFB5A6]">
                  <span>Archival Gift Wrap</span>
                  <span className="tabular-nums">{formatCurrency(giftWrapFee)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#BFB5A6]">
                <span>Insured Shipping</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F4EFE6]/10 pt-2.5 text-[16px] font-semibold text-[#F4EFE6]">
                <span>Total</span>
                <span className="tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>

            {view === 'bag' ? (
              <button
                type="button"
                onClick={() => setView('checkout')}
                className="mt-4 w-full cursor-pointer rounded-sm bg-[#C8A464] py-3 text-[14px] font-semibold text-[#12100E] transition-colors hover:bg-[#D7B87E] min-h-[44px]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="mt-4 w-full cursor-pointer rounded-sm bg-[#C8A464] py-3 text-[14px] font-semibold text-[#12100E] transition-colors hover:bg-[#D7B87E] min-h-[44px] tabular-nums"
              >
                Place Order · {formatCurrency(total)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
