import { Bell, Check } from 'lucide-react';
import { ALL_BRANDS, STUDIO_MEDIA } from '../data/products';
import { useProfile } from '../context/ProfileContext';
import { useToast } from '../context/ToastContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';

const UPCOMING_DROPS = [
  {
    id: 'drop-1',
    brand: 'Nike',
    title: 'Air Aero Carbon Low — Bone',
    window: 'January 2027',
    image: STUDIO_MEDIA.heroCampaign,
  },
  {
    id: 'drop-2',
    brand: 'Jordan',
    title: 'Retro High Basalt Pack',
    window: 'February 2027',
    image: STUDIO_MEDIA.jordanRetro,
  },
  {
    id: 'drop-3',
    brand: 'New Balance',
    title: '992 Architectural Concrete',
    window: 'March 2027',
    image: STUDIO_MEDIA.nbLifestyle,
  },
];

export function DropAlertsPage() {
  const { profile, alertBrands, updateProfile, toggleAlertBrand } = useProfile();
  const { showToast } = useToast();

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Drop Alerts' }]} />

      <div className="mt-6 pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Demo Notifications · Local Preferences
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
          Drop Alerts
        </h1>
        <p className="mt-3 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] max-w-xl">
          Choose the sneaker houses you follow to simulate release reminders locally in your browser.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-8">
          <div>
            <h2 className="font-display text-2xl uppercase tracking-wide mb-4">
              Select Brands to Follow
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {ALL_BRANDS.map((brand) => {
                const active = alertBrands.includes(brand);
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => {
                      const added = toggleAlertBrand(brand);
                      showToast({
                        title: added ? `Alerts enabled for ${brand}` : `Alerts paused for ${brand}`,
                        description: 'Saved locally as a demo notification preference.',
                      });
                    }}
                    className={`p-4 border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                        : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/60'
                    }`}
                  >
                    <span className="text-sm font-semibold">{brand}</span>
                    {active ? <Check className="w-4 h-4 shrink-0" /> : <Bell className="w-4 h-4 opacity-40 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-[#101010]/10 dark:border-white/10 space-y-4">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              Demo Alert Channels
            </h2>
            <label className="flex items-center justify-between py-3 border-b border-[#101010]/10 dark:border-white/10 cursor-pointer">
              <div>
                <p className="text-sm font-medium">Email drop digest (demo)</p>
                <p className="text-xs text-[#858585]">Simulated summary sent to {profile.email}</p>
              </div>
              <input
                type="checkbox"
                checked={profile.emailAlertsEnabled}
                onChange={(e) => updateProfile({ emailAlertsEnabled: e.target.checked })}
                className="w-5 h-5 accent-[#D6FF35] cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between py-3 border-b border-[#101010]/10 dark:border-white/10 cursor-pointer">
              <div>
                <p className="text-sm font-medium">Browser push preview (demo)</p>
                <p className="text-xs text-[#858585]">Local preference only — no system prompts</p>
              </div>
              <input
                type="checkbox"
                checked={profile.pushAlertsEnabled}
                onChange={(e) => updateProfile({ pushAlertsEnabled: e.target.checked })}
                className="w-5 h-5 accent-[#D6FF35] cursor-pointer"
              />
            </label>
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl uppercase tracking-wide mb-4">
            Upcoming Calendar (Demo)
          </h2>
          <div className="divide-y divide-[#101010]/10 dark:divide-white/10">
            {UPCOMING_DROPS.map((drop) => {
              const following = alertBrands.includes(drop.brand as (typeof ALL_BRANDS)[number]);
              return (
                <div key={drop.id} className="py-5 flex items-center gap-4">
                  <div className="w-24 aspect-[4/3] bg-[#ECECE6] dark:bg-[#171717] overflow-hidden shrink-0">
                    <SmartImage
                      src={drop.image}
                      alt={drop.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-[#858585]">
                      {drop.brand} · {drop.window}
                    </p>
                    <p className="text-base font-semibold truncate">{drop.title}</p>
                  </div>
                  <span
                    className={`text-xs font-mono shrink-0 ${
                      following ? 'text-[#101010] dark:text-[#D6FF35]' : 'text-[#858585]'
                    }`}
                  >
                    {following ? 'Alert On' : 'Paused'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
