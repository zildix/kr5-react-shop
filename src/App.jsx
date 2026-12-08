import { Route, Routes } from 'react-router-dom';
import { Container } from '@mui/material';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import ScrollToTop from './components/ScrollToTop';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import FavoritesPage from './pages/FavoritesPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';

// Главный компонент: общий каркас (шапка, подвал) и таблица маршрутов.
// Routes показывает только ту страницу, путь которой совпал с текущим адресом.
function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Header />
      <Container component="main" maxWidth="lg" className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
      <Footer />
    </div>
  );
}

export default App;
