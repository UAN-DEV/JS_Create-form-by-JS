'use strict'

export default class FormValidator {
  constructor(form, rules = [], onSubmit = null) {
    this.form = form;
    this.rules = rules;
    this.onSubmit = onSubmit;
    this.timers = new Map();
    const toggles = form.elements['toggle'];
    this.btnToggles = toggles ? (toggles.length ? Array.from(toggles) : [toggles]) : [];
    this.init();
  }
  validateWithDelay(field, fn, delay) {
    return (...args) => {
      clearTimeout(this.timers.get(field));
      const timerId = setTimeout(() => {this.timers.delete(field), fn(...args)}, delay);
      this.timers.set(field, timerId);
    };
  }

  init() {
    this.rules.forEach(
      ({ field, validator, message, eventName = 'change', syncWith, delay = 0 }) => {
        const validate = () => this.validateSingleField(field, validator, message);
        const handler = delay > 0 ? this.validateWithDelay(field, validate, delay) : validate;

        field.addEventListener(eventName, handler);
        syncWith && syncWith.addEventListener('input', () => field.value && validate());
      },
    );

    this.btnToggles.forEach((btn) => {
      const input = btn.parentElement.querySelector('input')
      input && btn.addEventListener('click', () =>
        btn.classList.toggle('is-visible', (input.type = input.type === 'password' ? 'text' : 'password') === 'text')
      );
    });

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.rules.every(({ field, validator, message }) => this.validateSingleField(field, validator, message)) 
        ? (this.onSubmit?.(this.getData()), this.reset()) 
        : this.form.querySelector('.error input')?.focus();
    });
  }

  validateSingleField(field, validator, message) {
    const wrapper = field.parentElement;
    const isFieldValid = Boolean(validator(field.value));

    wrapper.dataset.error = message;
    wrapper.classList.toggle('error', !isFieldValid);

    return isFieldValid
  }

  getData(data = {}) {
    for (const el of this.form.elements) el.id && !el.id?.includes('password') && (data[el.id] = el.name === 'check' ? el.checked : el.value);
    return data;
  }

  reset() {
    this.form.reset();

    this.form.querySelectorAll('.error').forEach((wrapper) => {
      wrapper.classList.remove('error');
      delete wrapper.dataset.error;
    });

    this.btnToggles.forEach((btn) => {
      btn.parentElement.querySelector('input')?.setAttribute('type', 'password');
      btn.classList.remove('is-visible');
    });
  }
}

