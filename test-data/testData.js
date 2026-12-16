export const userData = [
    {
        testname: "Valid Login",
        username: "standard_user",
        password: "secret_sauce",
        expectedMessage: "Thank you for your order!",
        errorMessage: ""
    },
    {
        testname: "locked user",
        username: "locked_out",
        password: "secret_sauce",
        expectedMessage: "",
        errorMessage: "Sorry, this user has been locked out."
    },
    {
        testname: "Invalid Password",
        username: "standard_user",
        password: "admin123",
        expectedMessage: "",
        errorMessage: "Username and password do not match"
    },
    {
        testname: "Invalid Username",
        username: "admin",
        password: "secret_sauce",
        expectedMessage: "",
        errorMessage: "Username and password do not match"
    }
]