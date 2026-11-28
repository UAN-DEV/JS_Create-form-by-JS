import { formConfiguration } from "./formConfiguration.js";

class Element {
  #config;
  #element = null;
  constructor(config) { this.#config = config };

  render(target) {
  this.#element = this.#createEl(this.#config);
  const parent =
    typeof target === "string"
      ? /^[#.]/.test(target)
        ? document.querySelector(target) : document.body.appendChild(document.createElement(target)) : null;
  (parent ?? document.body).append(this.#element);
}

  #createEl({ tag = "div", className, attributes = {}, textContent = "", childrens = [], }) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    Object.entries(attributes).forEach(([name, value]) => el.setAttribute(name, value), );
    if (textContent) el.textContent = textContent;
    el.append(...childrens.map((child) => this.#createEl(child)));
    return el;
  }
}

const myForm = new Element({
  tag: "form",
  className: "form-container",
  childrens: formConfiguration,
});
myForm.render(".art");
myForm.render("#main1");
myForm.render("main");
