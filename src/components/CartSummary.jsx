import { useState } from 'react';
import { Alert, Box, Button, Chip, Divider, Paper, TextField, Typography } from '@mui/material';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { formatPrice } from '../utils/productUtils';
import { useCart } from '../hooks/useShop';

function SummaryRow({ label, value, strong = false, color }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
      <Typography sx={{ fontWeight: strong ? 800 : 400 }}>{label}</Typography>
      <Typography sx={{ fontWeight: strong ? 800 : 600 }} color={color}>
        {value}
      </Typography>
    </Box>
  );
}

// Итог корзины и форма промокода (самостоятельная доработка: расчёт суммы, скидки, промокода).
function CartSummary({ totals, children }) {
  const { promoCode, applyPromoCode, removePromoCode } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState(null);

  function handlePromoSubmit(event) {
    event.preventDefault();
    const result = applyPromoCode(promoInput);
    setPromoMessage({ severity: result.ok ? 'success' : 'error', text: result.message });
    if (result.ok) {
      setPromoInput('');
    }
  }

  return (
    <Paper variant="outlined" sx={{ p: 3, display: 'grid', gap: 1.5, position: { md: 'sticky' }, top: { md: 96 } }}>
      <Typography variant="h6" component="h2">
        Итого
      </Typography>

      <SummaryRow label={`Товары (${totals.count} шт.)`} value={formatPrice(totals.fullPrice)} />
      {totals.productDiscount > 0 && (
        <SummaryRow
          label="Скидка на товары"
          value={`−${formatPrice(totals.productDiscount)}`}
          color="success.main"
        />
      )}
      {totals.promoPercent > 0 && (
        <SummaryRow
          label={`Промокод ${promoCode} (−${totals.promoPercent}%)`}
          value={`−${formatPrice(totals.promoDiscount)}`}
          color="success.main"
        />
      )}
      <Divider />
      <SummaryRow label="К оплате" value={formatPrice(totals.total)} strong />

      {promoCode ? (
        <Chip
          icon={<LocalOfferIcon />}
          label={`Промокод ${promoCode}`}
          color="success"
          onDelete={() => {
            removePromoCode();
            setPromoMessage({ severity: 'info', text: 'Промокод удалён.' });
          }}
          sx={{ justifySelf: 'start' }}
        />
      ) : (
        <Box component="form" onSubmit={handlePromoSubmit} noValidate sx={{ display: 'flex', gap: 1 }}>
          <TextField
            id="promo-code"
            label="Промокод"
            size="small"
            value={promoInput}
            onChange={(event) => {
              setPromoInput(event.target.value);
              setPromoMessage(null);
            }}
            placeholder="SALE10"
            fullWidth
          />
          <Button type="submit" variant="outlined">
            Применить
          </Button>
        </Box>
      )}

      {promoMessage && (
        <Alert severity={promoMessage.severity} role="status">
          {promoMessage.text}
        </Alert>
      )}

      {children}
    </Paper>
  );
}

export default CartSummary;
