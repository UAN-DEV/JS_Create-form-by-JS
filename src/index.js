import { formConfiguration } from "./configurationOfElements.js";
import { createElement } from "./createElement.js";
import { checkPasswordsMatch } from "./checkPasswordsMatch.js";
import { togglePasswordVisibility } from "./togglePasswordVisibility.js";

const form = createElement({ tag: "form", class: "form-container", childrens: formConfiguration, });

document.body.append(form);

const passwordInput = document.querySelector(`.form-input:has(.wrapper)`)

passwordInput.addEventListener('click', togglePasswordVisibility);
passwordInput.addEventListener("input", checkPasswordsMatch);

