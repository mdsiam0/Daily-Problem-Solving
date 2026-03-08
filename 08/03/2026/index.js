//Problem - 1


for (let i = 1; i <= 4; i++) {
    let line ="";

for (let j = 1; j <= i; j++){
    line += "#";
}
console.log(line);
}




// problem - 2

function convertTo24Hour(time) {
  let [timePart, modifier] = time.split(" ");
  let [hours, minutes] = timePart.split(":");

  hours = parseInt(hours);

  if (modifier === "PM" && hours !== 12) {
    hours += 12;
  }

  if (modifier === "AM" && hours === 12) {
    hours = 0;
  }

  hours = hours.toString().padStart(2, "0");

  return `${hours}:${minutes}`;
}


console.log(convertTo24Hour("02:30 PM"));
console.log(convertTo24Hour("12:10 AM"));
console.log(convertTo24Hour("11:45 AM"));