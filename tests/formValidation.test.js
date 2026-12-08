import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatPhone, validateOrderForm } from '../src/utils/formValidation.js';

const validForm = {
  name: 'Вениамин',
  email: 'student@mail.ru',
  phone: '+7 (999) 123-45-67',
  comment: '',
  agree: true
};

test('корректная форма не содержит ошибок', () => {
  assert.deepEqual(validateOrderForm(validForm), {});
});

test('пустая форма: ошибки во всех обязательных полях', () => {
  const errors = validateOrderForm({ name: '', email: '', phone: '', comment: '', agree: false });
  assert.deepEqual(Object.keys(errors).sort(), ['agree', 'email', 'name', 'phone']);
});

test('некорректный e-mail и телефон', () => {
  assert.ok(validateOrderForm({ ...validForm, email: 'mail@' }).email);
  assert.ok(validateOrderForm({ ...validForm, phone: '12345' }).phone);
  assert.ok(validateOrderForm({ ...validForm, phone: '+7 999 abc' }).phone);
  assert.ok(validateOrderForm({ ...validForm, phone: '+7 (999) 123-45-678' }).phone);
});

test('имя: минимум 2 символа и только буквы', () => {
  assert.ok(validateOrderForm({ ...validForm, name: 'A' }).name);
  assert.ok(validateOrderForm({ ...validForm, name: 'Иван123' }).name);
  assert.equal(validateOrderForm({ ...validForm, name: 'Анна-Мария' }).name, undefined);
});

test('комментарий: пустой или не короче 10 символов', () => {
  assert.ok(validateOrderForm({ ...validForm, comment: 'коротко' }).comment);
  assert.equal(validateOrderForm({ ...validForm, comment: 'Нужна консультация по монитору' }).comment, undefined);
});

test('маска телефона', () => {
  assert.equal(formatPhone('89991234567'), '+7 (999) 123-45-67');
  assert.equal(formatPhone('9991234567'), '+7 (999) 123-45-67');
  assert.equal(formatPhone('+7999'), '+7 (999)');
  assert.equal(formatPhone(''), '');
});
