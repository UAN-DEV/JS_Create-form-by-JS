"use strict";

export default function togglePasswordVisibility(e) {
  const btn = e.target.closest(".toggle-password");
  const input = btn?.parentElement.querySelector("input");
  if (!input) return;

  [input.type, btn.textContent] = input.type === "password" ? ["text", "👁️"] : ["password", "︶"];
}
