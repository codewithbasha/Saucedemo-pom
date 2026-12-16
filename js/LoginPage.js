// Username
// Password
// Login 

// Enter Username 
// Enter Password
// Click Login

export class LoginPage {

    username = "#user-name";
    password = "password";
    loginButton = "login-button"

    enterUsername() {
        console.log("Enter username")   // username.fill('')
    }

    enterPassword() {
        console.log("Enter password")      // password.fill('')
    }

    clickLogin() {
        console.log("Click Login")          // loginButton.click()
    }
}


