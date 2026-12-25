import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Package, Search, Truck } from 'lucide-react';
import { readStorage, STORAGE_KEYS } from '../utils/storage';
import { formatPrice } from '../utils/format';
import { Breadcrumb } from '../components/Breadcrumb';

const STAGES = [
  { key: 'Order Placed', detail: 'Demo confirmation recorded in your browser.' },
  { key: 'Processing', detail: 'Pair verified & boxed in simulated fulfillment.' },
  { key: 'Shipped', detail: 'Demo parcel handed to courier hub.' },
  { key: 'Delivered', detail: 'Simulated final delivery complete.' },
] as const;

interface TrackableOrder {
  orderNumber: string;
  date: string;
  total: number;
  city: string;
  stageIndex: number;
}

const DEMO_ORDERS: TrackableOrder[] = [
  {
    orderNumber: 'SH-DEMO-01',
    date: 'December 18, 2026',
    total: 240,
    city: 'Berlin',
    stageIndex: 2,
  },
  {
    orderNumber: 'SH-DEMO-02',
    date: 'December 04, 2026',
    total: 215,
    city: 'Tokyo',
    stageIndex: 3,
  },
];

export function OrderTrackingPage() {
  const [params] = useSearchParams();
  const storedOrders = useMemo(() => {
    const raw = readStorage<
      { orderNumber: string; date: string; total: number; city: string }[]
    >(STORAGE_KEYS.ORDERS, []);
    return raw.map((o) => ({ ...o, stageIndex: 1 }));
  }, []);

  const allOrders = useMemo(
    () => [...storedOrders, ...DEMO_ORDERS],
    [storedOrders]
  );

  const initialCode = params.get('order') || allOrders[0]?.orderNumber || 'SH-DEMO-01';
  const [inputCode, setInputCode] = useState(initialCode);
  const [selectedOrder, setSelectedOrder] = useState<TrackableOrder | null>(
    () =>
      allOrders.find(
        (o) => o.orderNumber.toLowerCase() === initialCode.toLowerCase()
      ) || allOrders[0]
  );
  const [notFound, setNotFound] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputCode.trim().replace(/^#/, '').toLowerCase();
    const match = allOrders.find(
      (o) => o.orderNumber.toLowerCase() === cleaned
    );
    if (match) {
      setSelectedOrder(match);
      setNotFound(false);
    } else {
      setSelectedOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Order Tracking' }]} />

      <div className="mt-6 pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Demo Simulation · No Live Carrier
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
          Order Tracking
        </h1>
        <p className="mt-3 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] max-w-xl">
          Inspect the simulated fulfillment progress for demo checkout orders or try sample codes <span className="font-mono">SH-DEMO-01</span> and <span className="font-mono">SH-DEMO-02</span>.
        </p>
      </div>

      <form onSubmit={handleLookup} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#858585] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Enter demo order code (e.g. SH-DEMO-01)"
            className="w-full pl-10 pr-4 py-3 text-sm font-mono bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:outline-none focus:border-[#101010] dark:focus:border-[#D6FF35]"
          />
        </div>
        <button
          type="submit"
          className="px-7 py-3 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors cursor-pointer"
        >
          Track
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {allOrders.map((order) => (
          <button
            key={order.orderNumber}
            type="button"
            onClick={() => {
              setInputCode(order.orderNumber);
              setSelectedOrder(order);
              setNotFound(false);
            }}
            className="text-xs font-mono px-3 py-1.5 border border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-[#D6FF35] cursor-pointer"
          >
            {order.orderNumber}
          </button>
        ))}
      </div>

      {notFound && (
        <div className="mt-12 p-8 border border-[#101010]/10 dark:border-white/10 max-w-xl">
          <p className="font-display text-2xl uppercase">Demo order not found</p>
          <p className="mt-1 text-sm text-[#858585]">
            Use one of the demo codes listed above or place a simulated order from Cart.
          </p>
        </div>
      )}

      {selectedOrder && (
        <div className="mt-12 p-6 sm:p-10 bg-[#ECECE6] dark:bg-[#171717]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8 border-b border-[#101010]/10 dark:border-white/10">
            <div>
              <p className="text-xs font-mono text-[#858585]">Demo Order</p>
              <h2 className="mt-1 font-display font-bold text-4xl uppercase">
                #{selectedOrder.orderNumber}
              </h2>
            </div>
            <div className="text-sm text-[#5A5A5A] dark:text-[#A8A8A8] font-mono tabular-nums">
              {selectedOrder.date} · {selectedOrder.city} · {formatPrice(selectedOrder.total)}
            </div>
          </div>

          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STAGES.map((stage, idx) => {
              const complete = idx <= selectedOrder.stageIndex;
              const current = idx === selectedOrder.stageIndex;
              return (
                <li key={stage.key} className="relative flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 flex items-center justify-center border ${
                        complete
                          ? 'bg-[#D6FF35] text-[#101010] border-[#101010] dark:border-[#D6FF35]'
                          : 'border-[#101010]/20 dark:border-white/20 text-[#858585]'
                      }`}
                    >
                      {idx === 2 ? (
                        <Truck className="w-4 h-4" />
                      ) : idx === 1 ? (
                        <Package className="w-4 h-4" />
                      ) : (
                        <Check className="w-4 h-4" />
                      )}
                    </span>
                    <span className="text-xs font-mono text-[#858585]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p
                    className={`font-display text-2xl uppercase ${
                      current
                        ? 'text-[#101010] dark:text-[#D6FF35]'
                        : complete
                        ? 'text-[#101010] dark:text-[#F5F5F0]'
                        : 'text-[#858585]'
                    }`}
                  >
                    {stage.key}
                  </p>
                  <p className="text-xs text-[#5A5A5A] dark:text-[#9A9A9A] leading-relaxed">
                    {stage.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
