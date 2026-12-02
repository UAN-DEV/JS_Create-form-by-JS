"use strict";
import { createElement } from "./createElement.js";
import { errorElementConfig } from "./configurationOfElements.js";
export function emailValidation() {
  const wrapper = this.closest(".wrapper");
  let errorElement = wrapper.querySelector(`.${errorElementConfig.class}`);
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  emailRegex.test(this.value)
    ? errorElement?.remove()
    : !errorElement && this.after( createElement({ ...errorElementConfig, text: "Email is not correct!" }) );
}
