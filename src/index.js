import formConfig from "./configurationOfElements.js";
import AuthForm from "./authForm.js";

const authForm = new AuthForm(formConfig, (data) => console.log('authForm data:', data));

authForm.mount();