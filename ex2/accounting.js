// constructor thta takes an owner parameter and sets the balance to 0 
// A credit(amount) method that adds money to the balance 
// a describe() method that returns a string
// expected output: "Ownder: Jeff, balance: 150"

class accounting { 
    constructor(owner){
        this.owner = owner;
        this.balance = 0;
    }
    credit(amount){
        this.balance += amount;
    }
    describe(){
        return `Owner: ${this.owner}, balance: ${this.balance}`;
    }
}

module.exports = accounting;

