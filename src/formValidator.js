'use strict'

export default class FormValidator {
  constructor(form, rules = [], onSubmit = null) {
    this.form = form;
    this.rules = rules;
    this.onSubmit = onSubmit; 
    this.init();
  }

  init() {
    this.rules.forEach(
      ({ field, validator, message, eventName = "change", syncWith }) => {
        const validate = () => this.validateSingleField(field, validator, message);
        field.addEventListener(eventName, validate);

        if (syncWith) syncWith.addEventListener('input', () => field.value && validate())
      },
    );

    this.form.querySelectorAll('.toggle-password').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = btn.parentElement.querySelector('input');
        if (!input) return;

        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.classList.toggle('is-visible', isPassword);
      });
    });

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const isValidData = this.rules
      .map(({ field, validator, message }) =>this.validateSingleField(field, validator, message))
      .every(Boolean);

      if (!isValidData) {
        this.form.querySelector(".has-error input")?.focus();
        return;
      }

      if (this.onSubmit) {
        this.onSubmit(this.getData());
        this.reset();
      }
    });
  }

  validateSingleField(field, validator, message) {
    const wrapper = field.parentElement;
    const isFieldValid = Boolean(validator(field.value));

    wrapper.dataset.error = message;
    wrapper.classList.toggle("has-error", !isFieldValid);

    return isFieldValid;
  }

  getData() {
    const data = {};
    const inputs = this.form.querySelectorAll("input, select, textarea");

    inputs.forEach(({ id, type, checked, value }) => {
      data[id] = type === "radio" || type === "checkbox" ? String(checked) : value});

    return data;
  }

    reset() {
    this.form.reset();

    this.form.querySelectorAll('.has-error').forEach((wrapper) => {
      wrapper.classList.remove('has-error');
      delete wrapper.dataset.error;
    });

    this.form.querySelectorAll('.toggle-password').forEach((btn) => {
      const input = btn.parentElement.querySelector('input');
      if (input) input.type = 'password';
      btn.classList.remove('is-visible');
    });
  }
}
