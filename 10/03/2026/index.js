//problem - 1

function isPrime(num) {
  if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
  
}

//problem - 2

console.log(isPrime(7));
console.log(isPrime(10));

const arr = [1,2,2,3,4,4,5,6,6]
const unique = [...new Set(arr)];

console.log(unique);