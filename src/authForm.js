import createElement from './createElement.js';
import FormValidator from './formValidator.js';
import createValidationRules from './createValidationRules.js';

export default class AuthForm {
  constructor(formConfig, rulesConfig, onSubmit) {
    this.formConfig = formConfig;
    this.rulesConfig = rulesConfig;
    this.onSubmit = onSubmit;
    this.element = this.render();
  }

  render() {
    const formElement = createElement({ tag: 'form', class: 'form-container', childrens: this.formConfig });
    const rules = createValidationRules(formElement, this.rulesConfig);
    this.validator = new FormValidator(formElement, rules, this.onSubmit);

    return formElement;
  }

  mount(container = document.body) { container.append(this.element) }
}
