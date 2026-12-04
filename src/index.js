import { form } from "./configurationOfElements.js";
import createElement from "./createElement.js";
import FormValidator from "./formValidator.js";
import { createValidationRules } from "./createValidationRules.js";

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 1. HW JS Create form by JS - создать форму с помощью API DOM.
const formField = createElement({ tag: 'form', class: 'form-container', childrens: form });
document.body.append(formField);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 2-3. HW JS. Password, Email and rest fields validation
const validationRules = createValidationRules(formField);

const validatorForm = new FormValidator(formField, validationRules, (formData) => {
  console.log('formData:', formData);
});