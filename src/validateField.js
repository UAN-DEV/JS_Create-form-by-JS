"use strict";

export const validateField = (validator = Boolean, errorMessage = 'Error!') => (e) => {
  const field = e.currentTarget;
  const wrapper = field.parentElement;

  wrapper.dataset.error = errorMessage;
  wrapper.classList.toggle('has-error', !validator(field.value));
};


// Валидатор для проверки соответствия одного поля другому
export const matchField = (targetField) => (value) => value === targetField.value;

// Валидатор для проверки по Regex
export const test = (regExp) => (str) => regExp.test(str);