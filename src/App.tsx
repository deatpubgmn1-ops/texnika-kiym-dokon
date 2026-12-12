import { RouterProvider, useRouter } from './context/RouterContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ExportPage } from './pages/ExportPage';

function ToastBanner() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-50 px-5 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium shadow-lg border border-[#3F3F46]"
    >
      {toast}
    </div>
  );
}

function PageContent() {
  const { pathname, navigate } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/katalog') return <CatalogPage />;
  if (pathname.startsWith('/mahsulot/')) {
    const slug = decodeURIComponent(pathname.replace('/mahsulot/', '').split('/')[0]);
    return <ProductDetailPage slug={slug} />;
  }
  if (pathname === '/toplamlar') return <CollectionsPage />;
  if (pathname === '/sevimlilar') return <WishlistPage />;
  if (pathname === '/savatcha') return <CartPage />;
  if (pathname === '/rasmiylashtirish') return <CheckoutPage />;
  if (pathname === '/buyurtmalar') return <OrdersPage />;
  if (pathname === '/biz-haqimizda') return <AboutPage />;
  if (pathname === '/aloqa') return <ContactPage />;
  if (pathname === '/loyiha-eksport') return <ExportPage />;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-24 text-center">
      <h1 className="font-editorial text-4xl font-semibold text-[#18181B] mb-3">
        Sahifa topilmadi
      </h1>
      <p className="text-sm text-[#57534E] mb-6">
        Siz qidirayotgan manzil mavjud emas. Bosh sahifaga yoki katalogga o'tishingiz mumkin.
      </p>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium"
      >
        Bosh sahifaga qaytish
      </button>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B]">
          <Header />
          <main className="flex-1">
            <PageContent />
          </main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <ToastBanner />
        </div>
      </StoreProvider>
    </RouterProvider>
  );
}
