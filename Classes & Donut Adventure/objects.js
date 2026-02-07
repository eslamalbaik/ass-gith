class Hamster {
  constructor(name) {
    this.owner = "";
    this.name = name;
    this.price = 15;
  }

  wheelRun() {
    console.log("squeak squeak");
  }

  eatFood() {
    console.log("nibble nibble");
  }

  getPrice() {
    return this.price;
  }
}

// Person class
class Person {
  constructor(name) {
    this.name = name;
    this.age = 0;
    this.height = 0;
    this.weight = 0;
    this.mood = 0;
    this.hamsters = [];
    this.bankAccount = 0;
  }

  getName() {
    return this.name;
  }

  getAge() {
    return this.age;
  }

  getWeight() {
    return this.weight;
  }

  greet() {
    console.log("Hello I am " + this.name);
  }

  eat() {
    this.weight = this.weight + 1;
    this.mood = this.mood + 1;
  }

  exercise() {
    this.weight = this.weight - 1;
  }

  ageUp() {
    this.age = this.age + 1;
    this.height = this.height + 1;
    this.weight = this.weight + 1;
    this.mood = this.mood - 1;
    this.bankAccount = this.bankAccount + 10;
  }

  buyHamster(hamster) {
    this.hamsters.push(hamster);
    this.mood = this.mood + 10;
    this.bankAccount = this.bankAccount - hamster.getPrice();
  }
}

// Timmy's story
let timmy = new Person("Timmy");

for (let i = 0; i < 5; i++) {
  timmy.ageUp();
}

for (let i = 0; i < 5; i++) {
  timmy.eat();
}

for (let i = 0; i < 5; i++) {
  timmy.exercise();
}

for (let i = 0; i < 4; i++) {
  timmy.ageUp();
}

let gus = new Hamster("Gus");
gus.owner = "Timmy";

timmy.buyHamster(gus);

for (let i = 0; i < 6; i++) {
  timmy.ageUp();
}

timmy.eat();
timmy.eat();

timmy.exercise();
timmy.exercise();
