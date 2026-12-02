"use strict";
import { createElement } from "./createElement.js";
import { passwordInputConfig, passwordConfirmInputConfig, errorElementConfig } from "./configurationOfElements.js";

export function checkPasswordsMatch() {
  const confirmInput = document.getElementById(passwordConfirmInputConfig.attr.id);
  const passwordInput = document.getElementById(passwordInputConfig.attr.id);
  let errorElement = document.getElementById(errorElementConfig.attr.id);

  passwordInput.value === confirmInput.value
    ? errorElement?.remove()
    : !errorElement && confirmInput.after(createElement(errorElementConfig));
}
