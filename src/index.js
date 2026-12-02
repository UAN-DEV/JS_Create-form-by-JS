import { formConfiguration } from "./configurationOfElements.js";
import { createElement } from "./createElement.js";
import { togglePasswordVisibility } from "./togglePasswordVisibility.js";
import { validateField } from "./validateField.js";

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 1. HW JS Create form by JS - создать форму с помощью API DOM.
const form = createElement({ tag: "form", class: "form-container", childrens: formConfiguration, });
document.body.append(form);


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 2. HW JS. Password validation - проверка соответствия поля Confirm Password полю Password
const passwordField = form.querySelector('#password')
const passwordConfirmField = form.querySelector('#password-confirm')
// Валидатор для проверки 
const matchField= (passwordField) => (value) => value === passwordField.value;

passwordConfirmField.addEventListener('input', validateField(matchField(passwordField), 'Passwords do not match!'));

// 2. HW JS. Password validation* - включение режима просмотра Password и Confirm Password
const passwordInputs = form.querySelector(`.form-input:has( .wrapper #password)`)
passwordInputs.addEventListener('click', togglePasswordVisibility);

// 2. HW JS. Password validation** - проверка надёжности пароля.
const passwordInput = form.querySelector(`#password`)
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
// Валидатор для проверки 
const passwordValidator = v => v.test.bind(passwordRegex);
passwordInput.addEventListener('input', validateField(passwordValidator(passwordRegex), 'Incorrect password!'));


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// 3. HW JS. Email validation - Написать функцию для валидации поля email.
const emailInput = form.querySelector(`#email`)
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Валидатор для проверки 
const emailValidator = v => v.test.bind(emailRegex);
emailInput.addEventListener('input', validateField(emailValidator(emailRegex), 'Invalid email address!'));
