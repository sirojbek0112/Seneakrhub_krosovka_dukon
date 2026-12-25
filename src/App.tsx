import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CompareProvider } from './context/CompareContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import { QuickViewProvider } from './context/QuickViewContext';
import { ProfileProvider } from './context/ProfileContext';
import { ReviewsProvider } from './context/ReviewsContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { IntroLoader } from './components/IntroLoader';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { NewArrivalsPage } from './pages/NewArrivalsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ComparePage } from './pages/ComparePage';
import { FinderPage } from './pages/FinderPage';
import { DealsPage } from './pages/DealsPage';
import { DropAlertsPage } from './pages/DropAlertsPage';
import { ProfilePage } from './pages/ProfilePage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <ProfileProvider>
            <CartProvider>
              <WishlistProvider>
                <CompareProvider>
                  <RecentlyViewedProvider>
                    <ReviewsProvider>
                      <QuickViewProvider>
                        <IntroLoader onComplete={handleIntroComplete} />
                        <BrowserRouter>
                          <Routes>
                            <Route element={<MainLayout />}>
                              <Route path="/" element={<HomePage />} />
                              <Route path="/discover" element={<DiscoverPage />} />
                              <Route path="/collections" element={<CollectionsPage />} />
                              <Route path="/collections/:brandSlug" element={<CollectionsPage />} />
                              <Route path="/new-arrivals" element={<NewArrivalsPage />} />
                              <Route path="/product/:slug" element={<ProductDetailPage />} />
                              <Route path="/compare" element={<ComparePage />} />
                              <Route path="/finder" element={<FinderPage />} />
                              <Route path="/deals" element={<DealsPage />} />
                              <Route path="/drops" element={<DropAlertsPage />} />
                              <Route path="/profile" element={<ProfilePage />} />
                              <Route path="/tracking" element={<OrderTrackingPage />} />
                              <Route path="/wishlist" element={<WishlistPage />} />
                              <Route path="/cart" element={<CartPage />} />
                              <Route path="/checkout" element={<CheckoutPage />} />
                              <Route path="/about" element={<AboutPage />} />
                              <Route path="*" element={<NotFoundPage />} />
                            </Route>
                          </Routes>
                        </BrowserRouter>
                      </QuickViewProvider>
                    </ReviewsProvider>
                  </RecentlyViewedProvider>
                </CompareProvider>
              </WishlistProvider>
            </CartProvider>
          </ProfileProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
