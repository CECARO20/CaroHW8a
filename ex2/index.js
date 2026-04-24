const accounting = require('./accounting');

const myAccount = new accounting('Jeff');
myAccount.credit(150);
console.log(myAccount.describe());

