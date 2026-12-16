class Vehicle{

start() {
	console.log("Vehicle started");
}

stop(){
	console.log("Vehicle stopped")
}

}

class Car extends Vehicle{

drive(){
	console.log('Car is driving')
}

}

class Bike extends Vehicle{

ride(){
	console.log('Bike is riding')
}

}


const car = new Car();
car.start();
car.drive();
car.stop();

const bike = new Bike();
bike.start();
bike.ride();
bike.stop();