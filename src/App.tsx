import { lazy, Suspense } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CartDrawer } from './components/layout/CartDrawer'
import { Cursor } from './components/layout/Cursor'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { HeroShell } from './components/layout/HeroShell'
import { Deferred } from './components/ui/Deferred'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { ToastHost } from './components/layout/ToastHost'
import { ErrorBoundary } from './components/layout/ErrorBoundary'
import { PageLoader } from './components/layout/PageLoader'
import HomePage from './pages/HomePage'

const StoryPage = lazy(() => import('./pages/StoryPage'))
const PhilosophyPage = lazy(() => import('./pages/PhilosophyPage'))
const MenuPage = lazy(() => import('./pages/MenuPage'))
const DishPage = lazy(() => import('./pages/DishPage'))
const SeasonalPage = lazy(() => import('./pages/SeasonalPage'))
const TeamPage = lazy(() => import('./pages/TeamPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderTrackingPage = lazy(() => import('./pages/OrderTrackingPage'))
const ReservationsPage = lazy(() => import('./pages/ReservationsPage'))
const PrivateDiningPage = lazy(() => import('./pages/PrivateDiningPage'))
const CateringPage = lazy(() => import('./pages/CateringPage'))
const LocationsPage = lazy(() => import('./pages/LocationsPage'))
const LocationPage = lazy(() => import('./pages/LocationPage'))
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'))
const JournalPage = lazy(() => import('./pages/JournalPage'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const FaqPage = lazy(() => import('./pages/FaqPage'))
const PolicyPage = lazy(() => import('./pages/PolicyPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const TemplatePage = lazy(() => import('./pages/TemplatePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="grain min-h-screen bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[600] focus:bg-ink focus:px-4 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-ivory"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <HeroShell />
      <Cursor />
      <Header />
      <CartDrawer />
      <ToastHost />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <main id="main" tabIndex={-1} className="min-h-screen focus:outline-none">
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes location={location}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/story" element={<StoryPage />} />
                  <Route path="/philosophy" element={<PhilosophyPage />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/menu/:slug" element={<DishPage />} />
                  <Route path="/seasonal" element={<SeasonalPage />} />
                  <Route path="/team" element={<TeamPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/order" element={<OrderPage />} />
                  <Route path="/order-tracking" element={<OrderTrackingPage />} />
                  <Route path="/order-tracking/:id" element={<OrderTrackingPage />} />
                  <Route path="/order/:slug" element={<ProductPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/reservations" element={<ReservationsPage />} />
                  <Route path="/private-dining" element={<PrivateDiningPage />} />
                  <Route path="/catering" element={<CateringPage />} />
                  <Route path="/locations" element={<LocationsPage />} />
                  <Route path="/locations/:slug" element={<LocationPage />} />
                  <Route path="/reviews" element={<ReviewsPage />} />
                  <Route path="/journal" element={<JournalPage />} />
                  <Route path="/journal/:slug" element={<ArticlePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/faq" element={<FaqPage />} />
                  <Route path="/delivery-returns" element={<PolicyPage slug="delivery-returns" />} />
                  <Route path="/privacy" element={<PolicyPage slug="privacy" />} />
                  <Route path="/terms" element={<PolicyPage slug="terms" />} />
                  <Route path="/account" element={<AccountPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/free-restaurant-website-template" element={<TemplatePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
        </motion.div>
      </AnimatePresence>
      <Deferred>
        <Footer />
      </Deferred>
    </div>
    </MotionConfig>
  )
}
