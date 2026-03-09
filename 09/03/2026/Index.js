// problem-1: Check whether a given year is a leap year in the Gregorian calendar

const leapyear = (year) => {
   return (year % 100 === 0) ? (year % 400 === 0) : (year % 4 === 0);
};

console.log(leapyear(2016));
console.log(leapyear(2000));
console.log(leapyear(1700));
console.log(leapyear(1800));
console.log(leapyear(100));

//Problem-2 Check two given numbers and return true if one of the number is 50 or if their sum is 50


function test50(x, y) {

   return ((x == 50 || y == 50) || (x + y == 50));

}


console.log(test50(50, 50));
console.log(test50(20, 50));
console.log(test50(20, 20));
console.log(test50(20, 30));

