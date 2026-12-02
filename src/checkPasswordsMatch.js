"use strict";
import { createElement } from "./createElement.js";
import { passwordInputConfig, passwordConfirmInputConfig, errorElementConfig } from "./configurationOfElements.js";

export function checkPasswordsMatch() {
  const passwordInput = this.closest('.form-input');
  const password = passwordInput.querySelector(`#${passwordInputConfig.attr.id}`);
  const errorElement = passwordInput.querySelector(`.${errorElementConfig.class}`);

  password.value === this.value
    ? errorElement?.remove()
    : !errorElement && this.after(createElement({ ...errorElementConfig, text: 'Password did not match!' }));
}
