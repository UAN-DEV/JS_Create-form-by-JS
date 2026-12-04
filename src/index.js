import formConfig from "./configurationOfElements.js";
import AuthForm from "./authForm.js";

const authForm = new AuthForm(formConfig, (data) => console.log('data for create account:', data));

authForm.mount();