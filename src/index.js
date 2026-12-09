import formConfig from "./configurationOfElements.js";
import { REGISTER_FORM_RULES } from "./validationConfig.js";
import AuthForm from "./authForm.js";
import Person from "./person.js";

const authForm = new AuthForm(formConfig, REGISTER_FORM_RULES, (formData) => {
  const person = new Person(formData)
  const storageKey = person.lastName ?? person['last-name']
  localStorage.setItem(storageKey, JSON.stringify(person))
  console.log(`Person(${storageKey}):`, person)
});

authForm.mount();
