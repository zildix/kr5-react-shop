// Валидация формы заявки (ПР №21, расширена в самостоятельной доработке).
// Функция принимает объект formData и возвращает объект ошибок:
// ключ — имя поля, значение — текст ошибки. Пустой объект = форма корректна.
// Ошибки не хранятся в отдельном состоянии: они вычисляются из formData при каждом рендере.

export const COMMENT_MAX_LENGTH = 500;

const NAME_PATTERN = /^[A-Za-zА-Яа-яЁё\s-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[0-9+\-()\s]+$/;

// Оставляет в номере только цифры: "+7 (999) 123-45-67" -> "79991234567"
export function getPhoneDigits(phone) {
  return phone.replace(/\D/g, '');
}

export function validateOrderForm(formData) {
  const errors = {};

  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const comment = formData.comment.trim();

  if (name.length < 2) {
    errors.name = 'Введите имя не короче 2 символов.';
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = 'Имя может содержать только буквы, пробел и дефис.';
  }

  if (email === '') {
    errors.email = 'Введите e-mail.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Введите корректный e-mail, например name@mail.ru.';
  }

  const phoneDigits = getPhoneDigits(phone);

  if (phone === '') {
    errors.phone = 'Введите номер телефона.';
  } else if (!PHONE_ALLOWED_PATTERN.test(phone)) {
    errors.phone = 'Телефон может содержать только цифры, пробелы, +, -, ( ).';
  } else if (phoneDigits.length !== 11 || !/^[78]/.test(phoneDigits)) {
    errors.phone = 'Введите российский номер из 11 цифр: +7 999 123-45-67.';
  }

  if (comment.length > 0 && comment.length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов или быть пустым.';
  } else if (comment.length > COMMENT_MAX_LENGTH) {
    errors.comment = `Комментарий не должен превышать ${COMMENT_MAX_LENGTH} символов.`;
  }

  if (!formData.agree) {
    errors.agree = 'Нужно согласие на обработку персональных данных.';
  }

  return errors;
}

// Маска телефона: приводит ввод к виду +7 (999) 123-45-67.
// Лишние цифры не обрезаются — тогда сработает валидация (11 цифр).
export function formatPhone(value) {
  let digits = getPhoneDigits(value);

  if (digits === '') {
    return value.trim() === '+' ? '+' : '';
  }

  if (digits[0] === '8') {
    digits = `7${digits.slice(1)}`;
  } else if (digits[0] !== '7') {
    digits = `7${digits}`;
  }

  const parts = [
    digits.slice(1, 4),
    digits.slice(4, 7),
    digits.slice(7, 9),
    digits.slice(9, 11)
  ];

  let result = '+7';
  if (parts[0]) result += ` (${parts[0]}`;
  if (parts[0].length === 3) result += ')';
  if (parts[1]) result += ` ${parts[1]}`;
  if (parts[2]) result += `-${parts[2]}`;
  if (parts[3]) result += `-${parts[3]}`;
  if (digits.length > 11) result += digits.slice(11);

  return result;
}
