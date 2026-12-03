import {form, firstName, lastName, displayName, email, password, passwordConfirm} from "./configurationOfElements.js";
import createElement from "./createElement.js";
import togglePasswordVisibility from "./togglePasswordVisibility.js";
import validateField, { matchField, test } from "./validateField.js";

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 1. HW JS Create form by JS - создать форму с помощью API DOM.
const formField = createElement({ tag: "form", class: "form-container", childrens: form, });
document.body.append(formField);


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 2. HW JS. Password validation - проверка соответствия поля Confirm Password полю Password
const passwordField = formField.querySelector(`#${password.attr.id}`)
const passwordConfirmField = formField.querySelector(`#${passwordConfirm.attr.id}`)

passwordConfirmField.addEventListener('input', validateField(matchField(passwordField), 'Passwords do not match!'));

// 2*. HW JS. Password validation - включение режима просмотра Password и Confirm Password
const passwordInputs = formField.querySelector(`.form-input:has( .wrapper #${password.attr.id})`)
passwordInputs.addEventListener('click', togglePasswordVisibility);

// 2**. HW JS. Password validation - проверка надёжности пароля.
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

passwordField.addEventListener('input', validateField(test(passwordRegex), 'Incorrect password'));


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 3. HW JS. Email validation - Написать функцию для валидации поля email.
const emailField = formField.querySelector(`#${email.attr.id}`)
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

emailField.addEventListener('input', validateField(test(emailRegex), 'Invalid email address!'));


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 3*. HW JS. Display Name validation
const displayNameField = formField.querySelector(`#${displayName.attr.id}`)
const displayNameRegex = /^[a-zA-Z0-9_-]{3,20}$/;

displayNameField.addEventListener('change', validateField(test(displayNameRegex), 'Please enter a valid display name'));


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 3**. HW JS. First Name and  Last Name validation 
const firstNameField = formField.querySelector(`#${firstName.attr.id}`)
const lasttNameField = formField.querySelector(`#${lastName.attr.id}`)
const nameRegex = /^[a-zA-Z'-]{2,30}$/;

firstNameField.addEventListener('change', validateField(test(nameRegex), 'Please enter a valid name'));
lasttNameField.addEventListener('change', validateField(test(nameRegex), 'Please enter a valid name'));
