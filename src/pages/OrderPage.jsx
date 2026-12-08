import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { submitOrder } from '../api/ordersApi';
import FormField from '../components/FormField';
import PageHeader from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useShop';
import { calculateCartTotals, getCartLines } from '../utils/cartUtils';
import { COMMENT_MAX_LENGTH, formatPhone, validateOrderForm } from '../utils/formValidation';
import { formatPrice } from '../utils/productUtils';
import { STORAGE_KEYS, loadFromStorage, removeFromStorage, saveToStorage } from '../utils/storage';

const ORDER_DRAFT_STORAGE_KEY = STORAGE_KEYS.orderDraft;

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: '',
  agree: false
};

// Порядок полей — для фокуса на первом поле с ошибкой
const FIELD_ORDER = ['name', 'email', 'phone', 'comment', 'agree'];

// Черновик из localStorage проверяем: берём только известные поля нужного типа
function loadDraft() {
  const draft = loadFromStorage(ORDER_DRAFT_STORAGE_KEY, null);

  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) {
    return initialFormData;
  }

  return {
    name: typeof draft.name === 'string' ? draft.name : '',
    email: typeof draft.email === 'string' ? draft.email : '',
    phone: typeof draft.phone === 'string' ? draft.phone : '',
    comment: typeof draft.comment === 'string' ? draft.comment : '',
    agree: draft.agree === true
  };
}

function isEmptyForm(formData) {
  return FIELD_ORDER.every((key) => formData[key] === initialFormData[key]);
}

// Страница заявки: controlled-форма, валидация, черновик в localStorage,
// имитация отправки через API-слой (ordersApi.submitOrder).
function OrderPage() {
  useDocumentTitle('Заявка');

  // Ленивая инициализация: черновик читается один раз при первом рендере.
  // (Чтение в useEffect с [] в StrictMode затиралось эффектом сохранения — см. README.)
  const [formData, setFormData] = useState(loadDraft);
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formMessage, setFormMessage] = useState(null); // { severity, title, text }

  const abortControllerRef = useRef(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const { cartItems, promoCode, clearCart } = useCart();
  const { products, isLoading: productsLoading } = useProducts();

  // Ошибки — производное значение: вычисляются из formData, отдельное состояние не нужно
  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  // /order?product=3 — заявка по конкретному товару (кнопка «Оставить заявку» на странице товара)
  const productIdFromUrl = Number(searchParams.get('product')) || null;
  const selectedProduct = products.find((product) => product.id === productIdFromUrl);
  const cartLines = getCartLines(cartItems, products);
  const cartTotals = calculateCartTotals(cartLines, promoCode);

  // Синхронизация черновика с localStorage (внешняя система -> useEffect).
  // Пустую форму не храним: ключ удаляется.
  useEffect(() => {
    if (isEmptyForm(formData)) {
      removeFromStorage(ORDER_DRAFT_STORAGE_KEY);
    } else {
      saveToStorage(ORDER_DRAFT_STORAGE_KEY, formData);
    }
  }, [formData]);

  // Если пользователь ушёл со страницы во время отправки — отменяем запрос
  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  // Ошибку поля показываем после попытки отправки или после того, как пользователь покинул поле
  function getFieldError(name) {
    return isSubmitted || touched[name] ? errors[name] : '';
  }

  // Универсальный обработчик для всех полей: поле определяется по атрибуту name
  function handleFieldChange(event) {
    const { name, type, value, checked } = event.target;
    let nextValue = type === 'checkbox' ? checked : value;

    if (name === 'phone') {
      nextValue = formatPhone(value);
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: nextValue
    }));
    setFormMessage(null);
  }

  function handleFieldBlur(event) {
    const { name } = event.target;
    setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));
  }

  function resetForm() {
    setFormData(initialFormData);
    setTouched({});
    setIsSubmitted(false);
    removeFromStorage(ORDER_DRAFT_STORAGE_KEY);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      const errorCount = Object.keys(errors).length;
      setFormMessage({
        severity: 'warning',
        text: `Проверьте поля формы: найдено ошибок — ${errorCount}.`
      });
      // Фокус на первое поле с ошибкой — удобно и для клавиатуры, и для экранного диктора
      const firstInvalid = FIELD_ORDER.find((name) => errors[name]);
      document.getElementById(`order-${firstInvalid}`)?.focus();
      return;
    }

    const order = {
      customer: {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        comment: formData.comment.trim()
      },
      productId: productIdFromUrl,
      // Отправляем только id товаров и количество — цену и итог должен считать сервер
      // (данным из браузера доверять нельзя). Состав берём прямо из корзины,
      // поэтому заявка корректна, даже если список товаров ещё загружается.
      items: cartItems.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      promoCode: cartItems.length > 0 ? promoCode : ''
    };

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setIsSending(true);
      setFormMessage(null);

      // Сейчас — имитация POST-запроса. В будущем — настоящий backend API.
      const result = await submitOrder(order, { signal: controller.signal });
      console.table(order.customer);

      setFormMessage({
        severity: 'success',
        title: `Заявка ${result.id} принята`,
        text: `Спасибо, ${order.customer.name}! Мы свяжемся с вами по телефону ${order.customer.phone}.`
      });
      saveToStorage(STORAGE_KEYS.lastOrder, { id: result.id, createdAt: result.createdAt });
      resetForm();

      if (order.items.length > 0) {
        clearCart();
      }
      if (productIdFromUrl) {
        setSearchParams({}, { replace: true });
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return;
      }
      setFormMessage({
        severity: 'error',
        title: 'Заявка не отправлена',
        text: error.message || 'Попробуйте ещё раз чуть позже.'
      });
    } finally {
      if (!controller.signal.aborted) {
        setIsSending(false);
      }
    }
  }

  return (
    <Box>
      <PageHeader
        title="Заявка на консультацию"
        subtitle="Заполните форму — менеджер перезвонит и поможет с выбором. Черновик сохраняется в браузере."
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 340px' }, gap: 3, alignItems: 'start' }}>
        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Форма заявки"
            sx={{ display: 'grid', gap: 1 }}
          >
            {selectedProduct && (
              <Alert
                severity="info"
                sx={{ mb: 2 }}
                action={
                  <Button color="inherit" size="small" onClick={() => setSearchParams({}, { replace: true })}>
                    Убрать
                  </Button>
                }
              >
                Заявка по товару: <strong>{selectedProduct.title}</strong>
              </Alert>
            )}

            <FormField
              label="Имя"
              name="name"
              value={formData.name}
              error={getFieldError('name')}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="Введите имя"
              autoComplete="name"
              required
            />
            <FormField
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              error={getFieldError('email')}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="example@mail.ru"
              autoComplete="email"
              required
            />
            <FormField
              label="Телефон"
              name="phone"
              type="tel"
              value={formData.phone}
              error={getFieldError('phone')}
              hint="Формат: +7 (999) 123-45-67"
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="+7 (999) 123-45-67"
              autoComplete="tel"
              required
            />
            <FormField
              label="Комментарий"
              name="comment"
              value={formData.comment}
              error={getFieldError('comment')}
              hint={`Необязательно. ${formData.comment.length}/${COMMENT_MAX_LENGTH}`}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="Кратко опишите задачу"
              as="textarea"
              maxLength={COMMENT_MAX_LENGTH + 50}
            />

            <FormControl error={Boolean(getFieldError('agree'))}>
              <FormControlLabel
                control={
                  <Checkbox
                    id="order-agree"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                  />
                }
                label="Согласен на обработку персональных данных"
              />
              <FormHelperText>{getFieldError('agree') || ' '}</FormHelperText>
            </FormControl>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                type="submit"
                size="large"
                disabled={isSending}
                startIcon={isSending ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
              >
                {isSending ? 'Отправляем…' : 'Отправить заявку'}
              </Button>
              <Button
                variant="outlined"
                type="button"
                size="large"
                disabled={isSending}
                onClick={() => {
                  resetForm();
                  setFormMessage({ severity: 'info', text: 'Черновик очищен.' });
                }}
              >
                Очистить черновик
              </Button>
            </Stack>

            {formMessage && (
              <Alert severity={formMessage.severity} sx={{ mt: 2 }} role="status" aria-live="polite">
                {formMessage.title && <AlertTitle>{formMessage.title}</AlertTitle>}
                {formMessage.text}
              </Alert>
            )}
          </Box>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3 }} component="aside" aria-labelledby="order-cart-title">
          <Typography id="order-cart-title" variant="h6" component="h3" sx={{ mb: 1 }}>
            Состав заказа
          </Typography>
          {productsLoading && cartItems.length > 0 ? (
            <Typography color="text.secondary">Загрузка…</Typography>
          ) : cartLines.length === 0 ? (
            <>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Корзина пуста — можно отправить заявку на консультацию без товаров.
              </Typography>
              <Button component={Link} to="/catalog" variant="outlined" size="small">
                Выбрать товары
              </Button>
            </>
          ) : (
            <>
              <List dense disablePadding>
                {cartLines.map((line) => (
                  <ListItem key={line.product.id} disableGutters>
                    <ListItemText
                      primary={line.product.title}
                      secondary={`${line.quantity} шт. × ${formatPrice(line.unitPrice)}`}
                    />
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 1 }} />
              {cartTotals.promoPercent > 0 && (
                <Typography variant="body2" color="success.main">
                  Промокод {promoCode}: −{formatPrice(cartTotals.promoDiscount)}
                </Typography>
              )}
              <Typography sx={{ fontWeight: 800 }}>Итого: {formatPrice(cartTotals.total)}</Typography>
              <Button component={Link} to="/cart" size="small" sx={{ mt: 1 }}>
                Изменить корзину
              </Button>
            </>
          )}
        </Paper>
      </Box>
    </Box>
  );
}

export default OrderPage;
