// import { faker } from '@faker-js/faker';
import { fakerEN_IN } from '@faker-js/faker'

// faker.seed(20261213);

// export const checkoutData = {
    
//     firstName : faker.person.firstName(),
//     lastName : faker.person.lastName(),
//     postalCode : faker.location.zipCode()
// }

// Indian male names

const maleNames = [
    'Rahul', 'Naresh', 'Vijay', 'Arjun', 'Salman'
]

const femaleNames = [
    'Divya', 'Sakshi', 'Priya', 'Meena', 'Lakshmi'
]

// Indian Surnames

const lastNames = [
    'Kumar', 'Sharma', 'Reddy', 'Nair' , 'Patel'
]


// export function createCheckoutData(sex: string) {
//     const firstName = sex === 'male' ? 

// fakerEN_IN.helpers.arrayElement(maleNames) : 

// fakerEN_IN.helpers.arrayElement(femaleNames)

// const lastName = fakerEN_IN.helpers.arrayElement(lastNames)

// const postalCode = fakerEN_IN.location.zipCode()

// return {
//     firstName, lastName, postalCode
// }
// }

export function createCheckoutData(sex : 'string') {

    return {
       
        firstName: fakerEN_IN.person.firstName(sex),
        lastName: fakerEN_IN.person.lastName(sex),
        postalCode: fakerEN_IN.location.zipCode('6#####')
    }
}