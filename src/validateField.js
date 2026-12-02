"use strict";

export const validateField = (validator = Boolean, errorMessage = 'Error!') => (e) => {
  const field = e.currentTarget;
  const wrapper = field.parentElement;

  wrapper.dataset.error = errorMessage;
  wrapper.classList.toggle('has-error', !validator(field.value));
};


