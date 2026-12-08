import { TextField } from '@mui/material';

// Переиспользуемое поле формы (ПР №21, переведено на MUI в ПР №24).
// TextField сам связывает label с полем, а ошибку показывает через error + helperText.
// helperText={error || hint || ' '} оставляет место под подсказку,
// чтобы форма не «прыгала» по высоте при появлении ошибки.
function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  hint = '',
  onChange,
  onBlur,
  placeholder = '',
  as = 'input',
  required = false,
  autoComplete,
  maxLength
}) {
  const fieldId = `order-${name}`;

  return (
    <TextField
      id={fieldId}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error || hint || ' '}
      required={required}
      autoComplete={autoComplete}
      fullWidth
      multiline={as === 'textarea'}
      minRows={as === 'textarea' ? 4 : undefined}
      slotProps={{ htmlInput: { maxLength } }}
    />
  );
}

export default FormField;
