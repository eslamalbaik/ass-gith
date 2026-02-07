// Hero class
class Hero {
  constructor(name) {
    this.name = name;
    this.health = 100;
    this.attacks = {
      sprinkleSpray: 5,
      sugarShock: 10
    };
    this.catchPhrases = [
      "I'm fresher than day old pizza",
      "You can't count my calories"
    ];
  }

  talkSass() {
    let index = Math.floor(Math.random() * this.catchPhrases.length);
    console.log(this.catchPhrases[index]);
  }

  announceHealth() {
    console.log("I am " + this.name + " and my health is at " + this.health);
  }

  battle(enemy) {
    let attackNames = Object.keys(this.attacks);
    let randomAttack = attackNames[Math.floor(Math.random() * attackNames.length)];
    let damage = this.attacks[randomAttack];
    
    enemy.health = enemy.health - damage;
    console.log(enemy.name + " got hit by " + randomAttack + "! His health is now at " + enemy.health + "!");
  }
}

// Enemy class
class Enemy {
  constructor(name) {
    this.name = name;
    this.health = 100;
    this.attacks = {
      pepperoniStars: 5,
      cheeseGrease: 10
    };
    this.catchPhrases = [
      "I'm YouTube famous!",
      "I'm more dangerous than an uncovered sewer"
    ];
  }

  talkSmack() {
    let index = Math.floor(Math.random() * this.catchPhrases.length);
    console.log(this.catchPhrases[index]);
  }

  announceHealth() {
    console.log("I am " + this.name + " and my health is at " + this.health);
  }

  battle(enemy) {
    let attackNames = Object.keys(this.attacks);
    let randomAttack = attackNames[Math.floor(Math.random() * attackNames.length)];
    let damage = this.attacks[randomAttack];
    
    enemy.health = enemy.health - damage;
    console.log(enemy.name + " got hit by " + randomAttack + "! His health is now at " + enemy.health + "!");
  }
}

// create Dougie and Pizza Rat
let dougie = new Hero("Dougie");
let pizzaRat = new Enemy("Pizza Rat");

// walking down the street
dougie.talkSass();
pizzaRat.talkSmack();
dougie.announceHealth();
pizzaRat.announceHealth();

// battle
pizzaRat.battle(dougie);
dougie.battle(pizzaRat);

pizzaRat.announceHealth();
dougie.announceHealth();
