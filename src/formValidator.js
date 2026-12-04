'use strict'

export default class FormValidator {
  constructor(form, rules = [], onSubmit = null) {
    this.form = form;
    this.rules = rules;
    this.onSubmit = onSubmit;
    this.passwordToggles = [...this.form.querySelectorAll('.toggle-password')].map((btn) => 
      ({btn, input: btn.parentElement.querySelector('input')}));
    this.init();
  }

  init() {
    this.rules.forEach(
      ({ field, validator, message, eventName = 'change', syncWith }) => {
        const validate = () => this.validateSingleField(field, validator, message);
        
        field.addEventListener(eventName, validate);
        syncWith && syncWith.addEventListener('input', () => field.value && validate());
      },
    );

    this.passwordToggles.forEach(({ btn, input }) => {
      input && btn.addEventListener('click', () =>
        btn.classList.toggle('is-visible', (input.type = input.type === 'password'? 'text' : 'password') === 'text')
      );
    });

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.rules
        .map(({ field, validator, message }) => this.validateSingleField(field, validator, message))
        .every(Boolean) ? 
        (this.onSubmit?.(this.getData()), this.reset()) 
        : this.form.querySelector('.has-error input')?.focus();
    });
  }

  validateSingleField(field, validator, message) {
    const wrapper = field.parentElement;
    const isFieldValid = Boolean(validator(field.value));

    wrapper.dataset.error = message;
    wrapper.classList.toggle('has-error', !isFieldValid);

    return isFieldValid;
  }

  getData(data = {}) {
    for (const el of this.form.elements) el.id && (data[el.id] = 'bool' in el.dataset ? String(el.checked) : el.value);
    return data;
  }

  reset() {
    this.form.reset();

    this.form.querySelectorAll('.has-error').forEach((wrapper) => {
      wrapper.classList.remove('has-error');
      delete wrapper.dataset.error;
    });

    this.passwordToggles.forEach(({ btn, input }) => {
      if (input) input.type = 'password';
      btn.classList.remove('is-visible');
    });
  }
}

