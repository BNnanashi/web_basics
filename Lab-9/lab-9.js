//Завдання 2
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
    move() {
        return `${this.brand} рухається`;
    }
}

class Car extends Vehicle {
    constructor(brand, doors) {
        super(brand);
        this.doors = doors;
    }
    honk() {
        return `${this.brand}: біп-біп!`;
    }
}

class ElectricCar extends Car {
    constructor(brand, doors, battery) {
        super(brand, doors);
        this.battery = battery;
    }
    move() {
        return `${super.move()} безшумно, батарея ${this.battery} кВт·год`;
    }
}

const tesla = new ElectricCar('Tesla', 4, 75);
console.log(tesla.move());
console.log(tesla.honk());

// Ланцюжок прототипів
let proto = Object.getPrototypeOf(tesla);
while (proto !== null) {
    console.log(proto.constructor.name);
    proto = Object.getPrototypeOf(proto);
}

//Завдання 3
const arr = [1, 2, 3];

console.log(({}).toString());
console.log(arr.toString());
console.log(Object.prototype.toString.call(arr));

// Щоб саме arr.toString() повертав [object Array]
arr.toString = Object.prototype.toString;
console.log(arr.toString());