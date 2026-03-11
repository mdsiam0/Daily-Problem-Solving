// Problem-1
// Write a function to check if a student has passed or failed.

function checkPassOrFail(marks) {
  if (marks >= 40) {
    return "Pass";
  } 
  else {
    return "Fail";
  }
}


console.log(checkPassOrFail(45));
console.log(checkPassOrFail(35));



// Problem-2 
// Write a function to convert a number into a string with dashes between each digit.

function dashNumber(num) {
  let numStr = num.toString();
  let result = "";

  for (let i = 0; i < numStr.length; i++) {
    
    result += numStr[i];

    
    if (i < numStr.length - 1) {
      result += "-";
    }
  }

  return result;
}


console.log(dashNumber(12345));
console.log(dashNumber(203987));