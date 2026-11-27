import { formConfiguration } from "./formConfiguration.js";

function createEl({ tag = 'div', className, attributes = {}, textContent = '', childrens = [] } = {}) {
  const el = document.createElement(tag);

  if (className) el.className = className;
  Object.entries(attributes).forEach(([name, value]) => el.setAttribute(name, value))
  el.textContent = textContent;
  el.append(...childrens.map(createEl))

  return el;
}

const form = createEl({
  tag: "form",
  className: "form-container",
  childrens: formConfiguration,
});

document.body.append(form);
