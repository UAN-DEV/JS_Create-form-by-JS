import { formConfiguration } from "./configurationOfElements.js";
import { createElement } from "./createElement.js";
import { checkPasswordsMatch } from "./checkPasswordsMatch.js";
import { togglePasswordVisibility } from "./togglePasswordVisibility.js";
import { emailValidation } from "./emailValidation.js";

const form = createElement({ tag: "form", class: "form-container", childrens: formConfiguration, });

document.body.append(form);

const passwordInputs = form.querySelector(`.form-input:has( .wrapper #password)`)
const passwordConfirm = passwordInputs.querySelector('#password-confirm')

passwordInputs.addEventListener('click', togglePasswordVisibility);
passwordConfirm.addEventListener("input", checkPasswordsMatch);

const emailInput = form.querySelector(`#email`)
emailInput.addEventListener('input', emailValidation)
