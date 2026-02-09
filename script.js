// CESTA DE OVOS

const eggs = [];
function addEgg() {
    if (eggs.length >= 10) {
        console.log("Não é possível adicionar mais ovos. O cesto está cheio.");
        return false;
    }
    eggs.push(`Egg ${eggs.length + 1}`);
    console.log("Egg added!");
    return true;
}
addEgg();
addEgg();
addEgg();
console.log(eggs);
console.log("Total de ovos:", eggs.length);

// FIZBUZZ

    function fizzBuzz(num) {
        if (num % 3 === 0 && num % 5 === 0) {
            return "FizzBuzz";
        } else if (num % 3 === 0) {
            return "Fizz";
        } else if (num % 5 === 0) {
            return "Buzz";
        } else {
            return num;
        }
    }
console.log(fizzBuzz(3));
console.log(fizzBuzz(5));
console.log(fizzBuzz(15));