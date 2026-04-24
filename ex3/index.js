// 3.	Playing with dates
//The npm package moment is very popular for managing dates and times.
//Create a Node package and install the current moment version as a dependency. Then, load this package and use it to:
//•	Display the current date.
//•	Compute the number of years since 1976, November 26th.

const moment = require("moment");

// Display the current date
const currentDate = moment().format("dddd, MMMM Do YYYY");
console.log(currentDate);

// Compute the number of years since 1976, November 26th
const years = moment().diff(moment("1976-11-26"), "years");
console.log(`${years} years ago`);