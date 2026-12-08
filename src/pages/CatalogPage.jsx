import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, AlertTitle, Box, Button, Pagination, Typography } from '@mui/material';
import CatalogControls from '../components/CatalogControls';
import LoadError from '../components/LoadError';
import PageHeader from '../components/PageHeader';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { ALL_CATEGORIES, CATEGORIES, getCategoryLabel, isKnownCategory } from '../data/categories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useCart, useNotification } from '../hooks/useShop';
import { getPreparedProducts, paginateProducts } from '../utils/productUtils';

// Страница каталога. Здесь хранится состояние каталога (подъём состояния):
// CatalogControls только показывает поля, ProductList только выводит товары.
function CatalogPage() {
  // Товары загружаются через API-слой (хук useProducts -> getProducts)
  const { products, isLoading, error, retry } = useProducts();

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category');

  // Выбранная категория хранится не в useState, а в адресе страницы (useSearchParams):
  // так ссылка /catalog?category=audio открывает нужную категорию,
  // а кнопки «Назад/Вперёд» браузера и пункт меню «Каталог» сразу меняют фильтр.
  const selectedCategory = isKnownCategory(categoryFromUrl) ? categoryFromUrl : ALL_CATEGORIES;

  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState('default');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [page, setPage] = useState(1);

  const { addToCart } = useCart();
  const { notify } = useNotification();

  useDocumentTitle(
    selectedCategory === ALL_CATEGORIES ? 'Каталог' : `Каталог: ${getCategoryLabel(selectedCategory)}`
  );

  // Производные значения: НЕ хранятся в состоянии, а вычисляются при каждом рендере
  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType,
    onlyAvailable
  );
  const { items: pageProducts, currentPage, totalPages } = paginateProducts(visibleProducts, page);

  // При изменении условий поиска возвращаемся на первую страницу
  function handleSearchChange(value) {
    setSearchQuery(value);
    setPage(1);
  }

  function handleCategoryChange(value) {
    setPage(1);
    setSearchParams(value === ALL_CATEGORIES ? {} : { category: value });
  }

  function handleSortChange(value) {
    setSortType(value);
    setPage(1);
  }

  function handleOnlyAvailableChange(value) {
    setOnlyAvailable(value);
    setPage(1);
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSortType('default');
    setOnlyAvailable(false);
    handleCategoryChange(ALL_CATEGORIES);
  }

  function handleAddToCart(product) {
    addToCart(product.id);
    notify(`«${product.title}» добавлен в корзину`);
  }

  function handlePageChange(event, value) {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderContent() {
    if (isLoading) {
      return <ProductListSkeleton />;
    }

    if (error) {
      return <LoadError title="Не удалось загрузить каталог" error={error} onRetry={retry} />;
    }

    if (visibleProducts.length === 0) {
      return (
        <Alert
          severity="info"
          action={
            <Button color="inherit" size="small" onClick={handleResetFilters}>
              Сбросить фильтры
            </Button>
          }
        >
          <AlertTitle>По выбранным условиям товары не найдены</AlertTitle>
          {searchQuery.trim() !== '' && `По запросу «${searchQuery.trim()}» ничего нет. `}
          Попробуйте изменить запрос или выбрать другую категорию:
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
            {CATEGORIES.map((category) => (
              <Button
                key={category.value}
                size="small"
                variant="outlined"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange(category.value);
                }}
              >
                {category.label}
              </Button>
            ))}
          </Box>
        </Alert>
      );
    }

    return (
      <>
        <ProductList products={pageProducts} onAddToCart={handleAddToCart} />
        {totalPages > 1 && (
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}
            getItemAriaLabel={(type, pageNumber, selected) => {
              if (type === 'page') {
                return selected ? `Страница ${pageNumber}, текущая` : `Перейти на страницу ${pageNumber}`;
              }
              return type === 'next' ? 'Следующая страница' : 'Предыдущая страница';
            }}
          />
        )}
      </>
    );
  }

  return (
    <Box component="section" aria-labelledby="catalog-title">
      <PageHeader
        title={
          <span id="catalog-title">
            {selectedCategory === ALL_CATEGORIES ? 'Каталог товаров' : getCategoryLabel(selectedCategory)}
          </span>
        }
        subtitle="Игровые консоли, аудио, мониторы и аксессуары"
      >
        {!isLoading && !error && (
          <Typography aria-live="polite">
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </Typography>
        )}
      </PageHeader>

      <Box sx={{ mb: 3 }}>
        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onlyAvailable={onlyAvailable}
          onSearchChange={handleSearchChange}
          onCategoryChange={handleCategoryChange}
          onSortChange={handleSortChange}
          onOnlyAvailableChange={handleOnlyAvailableChange}
        />
      </Box>

      {renderContent()}
    </Box>
  );
}

export default CatalogPage;
