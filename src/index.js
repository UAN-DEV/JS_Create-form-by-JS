import formConfig from "./configurationOfElements.js";
import AuthForm from "./authForm.js";

const authForm = new AuthForm(formConfig, (data) => console.log('details for creating an account:', data));

authForm.mount();