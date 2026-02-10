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

// fizzBuzz in array while loop
    let output = [];
    let count = 1;
    function fizzBuzz() {
        while (count <= 100) {
        if (count % 3 === 0 && count % 5 === 0) {
            output.push("FizzBuzz");
        } else if (count % 3 === 0) {
            output.push("Fizz");
        } else if (count % 5 === 0) {
            output.push("Buzz");
        } else {
            output.push(count)
        }
        count++;
    }
    }
    fizzBuzz();
    fizzBuzz();
    fizzBuzz();
    console.log(output);

    // while loop
    var i = 1;
    while(i<2) {
        console.log(i)
        i++;
    }
    // for loop
    for (var i = 1; i < 2; i++) {
        console.log(i)
    }

    let output1 = [];
    function fizzBuzz() {
        for (let count = 1; count <= 100; count++) {
            if (count % 3 === 0 && count % 5 === 0) {
                output1.push("FizzBuzz");
            } else if (count % 3 === 0) {
                output1.push("Fizz");
            } else if (count % 5 === 0) {
                output1.push("Buzz");
            } else {
                output1.push(count)
            }           
        }    }
    fizzBuzz();
    console.log(output1);
