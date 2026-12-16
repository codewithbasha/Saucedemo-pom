// Four Pillars of OOPS 
// 1. Encapsulation - is bundling data and behavior and controlling access
// 2. Inheritance - one class can inherit the functionality of another class
// 3. Polymorphism - same method name produces different behavior - 
//                   this is run time polymorphism through method overriding
// 4. Abstraction
/*
class BankAccount{

    private balance: number = 10000;        // data

    deposit(amount: number){                 // methods
        // this.balance = this.balance + amount;
        this.balance += amount;
    }

    getBalance(){                            // methods
        return this.balance;
    }
    
}

const account = new BankAccount();

account.deposit(5000);

console.log("Current Balance: ", account.getBalance())



// Not Allowed:
// account.balance = 50000;

// 2. Inheritance

// Single Inheritance

class Vehicle {
    start(){
        console.log("Vehicle started")
    }
}

class Car extends Vehicle{     // extends keyword establishes inheritance
    drive(){
        console.log("Car is driving")
    }
}

const myCar = new Car();

myCar.start()
myCar.drive()


// Multi-Level Inheritance

class GrandFather{
    house(){
        console.log('GrandFather owns the house')
    }

}

class Father extends GrandFather{
    car(){
        console.log('Father owns the car')
    }

}

class Son extends Father{
    bike(){
        console.log('Son owns the bike')
    }
}

class Daughter extends Father{
    bike(){
        console.log('Son owns the bike')
    }
}

const obj = new Son();
obj.bike()
obj.car()
obj.house()


class A {
    house(){
        console.log('GrandFather owns the house')
    }

}

class B extends A {
    car(){
        console.log('Father owns the car')
    }

}

class C extends B {
    bike(){
        console.log('Son owns the bike')
    }
}

const obj1 = new C();
obj1.bike()
obj1.car()
obj1.house()


// Hierarchical Inheritance

class Apple {
    house(){
        console.log('GrandFather owns the house')
    }

}

class Banana extends Apple {
    car(){
        console.log('Father owns the car')
    }

}

class Cucumber extends Apple {
    bike(){
        console.log('Son owns the bike')
    }
}

const obj2 = new C();
obj1.bike()
obj1.car()
obj1.house()



// Important: The biggest advantage is code reusability 

// 3. Polymorphism 

class Bird {

    makeSound() {
        console.log("Bird makes a pleasant sound")
    }
}

class Sparrows extends Bird {

    override makeSound() {
        console.log("Sparrows Chirps")
    }
}

class Pigeon extends Bird {

    override makeSound() {
        console.log("Pigeon Coos")
    }
}

const sparrow = new Sparrows();
const pigeon = new Pigeon();

sparrow.makeSound();
pigeon.makeSound();
*/

// 4. Abstraction 

abstract class Payment {

    abstract pay(amount: number) : void;

    receipt(){
        console.log("Payment receipt generated")
    }
}

class UPIPayment extends Payment{

    pay(amount: number) {
        console.log('Paid through UPI:', amount)
    }
    
}

class CreditCardPayment extends Payment{

    pay(amount: number) {
        console.log('Paid through Credit Card:', amount)
    }
    
}


class DebitCardPayment extends Payment{

    pay(amount: number) {
        console.log('Paid through Debit Card:', amount)
    }
    
}

const payment1 = new UPIPayment()

payment1.pay(500)
payment1.receipt()
const payment2 = new CreditCardPayment()
payment2.pay(500)
payment2.receipt()
const payment3 = new DebitCardPayment()
payment3.pay(500)
payment3.receipt()


