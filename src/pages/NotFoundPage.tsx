import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-28 text-center">
      <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#858585]">404</p>
      <h1 className="mt-3 font-display font-bold uppercase text-6xl sm:text-7xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-sm text-[#858585]">
        The route you requested does not exist on SneakerHub.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block px-8 py-4 text-xs font-bold uppercase tracking-[0.12em] bg-[#D6FF35] text-[#101010]"
      >
        Back to Home
      </Link>
    </div>
  );
}
