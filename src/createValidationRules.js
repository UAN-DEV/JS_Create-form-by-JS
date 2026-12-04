'use strict'
import { firstName, lastName, displayName, email, password, passwordConfirm} from "./configurationOfElements.js";

export default function createValidationRules(form) {
  const nameRegex = /^[a-zA-Z'-]{2,30}$/;
  const displayNameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  const matchField = (targetField) => (value) => value === targetField.value;
  const test = (regExp) => (str) => regExp.test(str);
  
  const firstNameField = form.querySelector(`#${firstName.attr.id}`);
  const lastNameField = form.querySelector(`#${lastName.attr.id}`);
  const displayNameField = form.querySelector(`#${displayName.attr.id}`);
  const emailField = form.querySelector(`#${email.attr.id}`);
  const passwordField = form.querySelector(`#${password.attr.id}`);
  const passwordConfirmField = form.querySelector(`#${passwordConfirm.attr.id}`);

  return [
    { field: firstNameField, validator: test(nameRegex), message: 'Please enter a valid name', eventName: 'change' },
    { field: lastNameField, validator: test(nameRegex), message: 'Please enter a valid name', eventName: 'change' },
    { field: displayNameField, validator: test(displayNameRegex), message: 'Please enter a valid display name', eventName: 'change' },
    { field: emailField, validator: test(emailRegex), message: 'Invalid email address!' },
    { field: passwordField, validator: test(passwordRegex), message: 'Incorrect password' },
    {
      field: passwordConfirmField,
      validator: matchField(passwordField),
      message: 'Passwords do not match!',
      syncWith: passwordField,
    },
  ];
}