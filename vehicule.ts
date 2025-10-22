// Step 1: Define the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Step 2: Implement the Car class that implements Vehicle
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructor initializes make, model, and year
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implement the start method
  start(): void {
    console.log("Car engine started");
  }
}

// Step 3: Create an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);

// Step 4: Call the start method
myCar.start();
