'use strict'

export default function createElement({ tag = "div", class: className, attr = {}, text = "", childrens = [], } = {}) {
  const el = document.createElement(tag);

  if (className) el.className = className;
  Object.entries(attr).forEach(([name, value]) => el.setAttribute(name, value) );
  el.textContent = text;
  el.append(...childrens.map(createElement));

  return el;
}
