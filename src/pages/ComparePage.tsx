import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitCompareArrows, Plus, X } from 'lucide-react';
import { useCompare, MAX_COMPARE_ITEMS } from '../context/CompareContext';
import { PRODUCTS, Product } from '../data/products';
import { formatPrice } from '../utils/format';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';

function getMaterial(product: Product): string {
  const found = product.specs.find((s) => s.label.toLowerCase() === 'upper');
  return found ? found.value : 'Engineered composite upper';
}

export function ComparePage() {
  const { ids, toggleItem, removeItem, clearCompare } = useCompare();
  const [highlightDiff, setHighlightDiff] = useState(true);

  const selected = useMemo(
    () =>
      ids
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [ids]
  );

  const availableToAdd = useMemo(
    () => PRODUCTS.filter((p) => !ids.includes(p.id)).slice(0, 6),
    [ids]
  );

  const isDifferent = (values: string[]) => new Set(values).size > 1;

  const rows: { label: string; values: string[] }[] = useMemo(
    () => [
      { label: 'Brand', values: selected.map((p) => p.brand) },
      { label: 'Price', values: selected.map((p) => formatPrice(p.price)) },
      { label: 'Category', values: selected.map((p) => p.category) },
      {
        label: 'Colorways',
        values: selected.map((p) => p.colorways.map((c) => c.name).join(', ')),
      },
      { label: 'Material', values: selected.map((p) => getMaterial(p)) },
      {
        label: 'Sizes (US)',
        values: selected.map(
          (p) => `${p.sizes[0]} – ${p.sizes[p.sizes.length - 1]}`
        ),
      },
      {
        label: 'Availability',
        values: selected.map((p) => (p.inStock ? 'In Stock' : 'Sold Out')),
      },
      { label: 'Description', values: selected.map((p) => p.shortDescription) },
    ],
    [selected]
  );

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Compare Sneakers' }]} />

      <div className="mt-6 pb-8 border-b border-[#101010]/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Side by Side · Up to {MAX_COMPARE_ITEMS} Pairs
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
            Sneaker Compare
          </h1>
        </div>

        {selected.length > 0 && (
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2.5 text-xs font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={highlightDiff}
                onChange={(e) => setHighlightDiff(e.target.checked)}
                className="accent-[#D6FF35] w-4 h-4 cursor-pointer"
              />
              <span>Highlight differences</span>
            </label>
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs underline underline-offset-4 text-[#858585] hover:text-[#101010] dark:hover:text-[#D6FF35] cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="py-20 text-center max-w-lg mx-auto">
          <GitCompareArrows className="w-10 h-10 mx-auto text-[#858585]" strokeWidth={1.5} />
          <h2 className="mt-5 font-display text-3xl uppercase">
            Select 2 to 4 sneakers to compare
          </h2>
          <p className="mt-2 text-sm text-[#858585]">
            Click the compare icon on any sneaker card or pick pairs below to start side-by-side analysis.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {PRODUCTS.slice(0, 3).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => toggleItem(p.id)}
                className="px-4 py-2.5 text-xs font-medium border border-[#101010]/20 dark:border-white/20 hover:border-[#101010] dark:hover:border-[#D6FF35] inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{p.name}</span>
              </button>
            ))}
          </div>
          <Link
            to="/discover"
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#D6FF35] text-[#101010]"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-10 overflow-x-auto pb-4">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="w-40 pb-6 pr-4 align-bottom text-xs font-semibold uppercase tracking-[0.08em] text-[#858585]">
                    Specification
                  </th>
                  {selected.map((product) => (
                    <th key={product.id} className="pb-6 px-4 align-top min-w-[200px]">
                      <div className="relative aspect-[4/3] bg-[#ECECE6] dark:bg-[#171717] overflow-hidden">
                        <Link to={`/product/${product.slug}`} className="block w-full h-full">
                          <SmartImage
                            src={product.colorways[0].image}
                            alt={product.name}
                            objectPosition={product.colorways[0].objectPosition}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-[#101010]/80 text-white hover:bg-[#D6FF35] hover:text-[#101010] transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="mt-3 block font-display text-2xl uppercase leading-none hover:underline underline-offset-4 decoration-[#D6FF35]"
                      >
                        {product.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#101010]/10 dark:divide-white/10">
                {rows.map((row) => {
                  const differs = selected.length > 1 && isDifferent(row.values);
                  return (
                    <tr
                      key={row.label}
                      className={
                        highlightDiff && differs
                          ? 'bg-[#D6FF35]/15 dark:bg-[#D6FF35]/10'
                          : ''
                      }
                    >
                      <td className="py-4 pr-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E6E] dark:text-[#9A9A9A] align-top">
                        <div>{row.label}</div>
                        {highlightDiff && differs && (
                          <div className="mt-1 text-[10px] font-mono text-[#101010] dark:text-[#D6FF35] normal-case tracking-normal">
                            Differs
                          </div>
                        )}
                      </td>
                      {row.values.map((val, idx) => (
                        <td
                          key={`${row.label}-${selected[idx].id}`}
                          className="py-4 px-4 align-top leading-relaxed font-normal"
                        >
                          {row.label === 'Price' ? (
                            <span className="font-mono font-medium tabular-nums">{val}</span>
                          ) : (
                            val
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {selected.length < MAX_COMPARE_ITEMS && (
            <div className="mt-12 pt-8 border-t border-[#101010]/10 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-4">
                Add another sneaker ({MAX_COMPARE_ITEMS - selected.length} slot
                {MAX_COMPARE_ITEMS - selected.length === 1 ? '' : 's'} remaining)
              </p>
              <div className="flex flex-wrap gap-2.5">
                {availableToAdd.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => toggleItem(product.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-[#101010]/20 dark:border-white/20 hover:border-[#101010] dark:hover:border-[#D6FF35] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{product.brand} {product.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
