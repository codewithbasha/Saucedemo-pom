// class Student{

//     name = "Karthi";
//     age = 25;
//     course = "Playwright";

// }

// const student1 = new Student();
// const student2 = new Student();

// console.log(student1.name)
// console.log(student2.name)


// class Student{

//     // 1. Properties

//     collegeName = "Anna University";
//     name;
//     age;

//     // Constructor helps us initialize each object with different values

//     // 2. Constructor helps us to initialize class properties

//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     // 3. Action Methods

//     attendClass(){
//         console.log(this.name + " is attending class")
//     }

// }




// const student1 = new Student("Monica", 25);
// const student2 = new Student("Karthi", 25);

// // console.log(student1.collegeName)
// // console.log(student2.collegeName)

// student1.attendClass()



// class
// object 
// this 
// new 
// constructor 
// import 
// export 
// method invocation

// Inheritance 
// Interface 
// Polymorphism
// Encapsulation

// // Hooks - Before Each / After Each / Before ALL / After ALL
// // Tags
// // Single File / Multiple Files
// // Screenshot / Full Page Screenshot / Screenshot for a particular element / SS with time stamp

// Reports - screenshot
/*

class employee{
    // name="Madhan";
    // age=26;
    // Department="Testing";
    readonly name;
    readonly age;
    readonly department;

    constructor(name: string, age: number,department: string){
        this.name=name
        this.age=age
        this.department = department
    }

    displayDetails() {
        console.log("name: ", this.name)
        console.log("department: ", this.department)
        console.log("age: ", this.age)
    }

}

const emp= new employee("Karthi",27, "Credit Card")

const emp1= new employee("Nila",26, "NetBanking")

const emp2= new employee("Vini",26, "Loan")

emp.displayDetails()
emp1.displayDetails()
emp2.displayDetails()
console.log(emp.name)

console.log(emp.age)

console.log(emp.department)



// Exercise 5 – Playwright scenario

class ProductsPage{
    productTitle="tees";
    addToCartButton="Added";
    openProducts(){
        console.log(this.productTitle)
        console.log(this.addToCartButton)
    }

    addProductToCart(){
        console.log("Product Added to Cart")
    }
}

const product = new ProductsPage()
product.openProducts()
product.addProductToCart()



// Exercise 6 – Challenge
// Create a BankAccount class with accountHolder and balance properties.
// Add methods:
// deposit(amount)
// withdraw(amount)
// checkBalance()


class BankAccount{

    accountHolder="Vignesh";
    private balance: number = 10000;
    

    deposit(amount: number){
        console.log(this.accountHolder)
        console.log("Deposited Amount "+ amount)
        this.balance += amount   // Incremental Assignment Operator
        console.log(this.balance)
    }

    withdraw(amount: number){
        console.log(this.accountHolder)
        console.log("Withdrwal Amount "+ amount)
        this.balance-=amount
        console.log(this.balance)
    }
    getBalance(){
        // console.log(this.accountHolder)
        return "Total Balance "+ this.balance
    }
    }

    const account = new BankAccount();

    // account.balance = 500000;  // Not allowed when balance is declared as private
    account.deposit(5000)
    console.log(account.getBalance())
    account.withdraw(10000)
    console.log(account.getBalance())

*/

    abstract class Payment {

        abstract pay(amount: number) : void;

        receipt(){
            console.log('Payment receipt generated')
        }
    }

    class UPIPayment extends Payment{

        pay(amount: number): void {
           console.log("Paid through UPI: " + amount)
        }

    }


    class CreditCardPayment extends Payment{

        pay(amount: number): void {
           console.log("Paid through Credit Card: " + amount)
        }

    }


    // const pay = new Payment() // Error: Cannot create an instance of an abstract class.

    const payment1 = new UPIPayment ();
    const payment2 = new CreditCardPayment ();

    payment1.pay(5000);
    payment1.receipt();

    payment2.pay(500);
    payment2.receipt();
    