import { LoginPage } from "./LoginPage.js";

const login = new LoginPage();

login.enterUsername();
login.enterPassword();
login.clickLogin()


// POM is a design pattern 
// 1. We seperate classes for individual web pages, locators and page-related actions
// 2. Reusable, Maintainable