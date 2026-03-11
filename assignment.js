//1.Write a function calculateTotal(price, deliveryFee) , with delivery fees being "default parameter"that returns 
// the total cost of an order by adding the price and the delivery fee.

function calculateTotal(price, deliveryFee = 50) {
  return price + deliveryFee;
}

console.log(calculateTotal(500));      
console.log(calculateTotal(500, 20));  

//2.Write a function greetUser(name, greeting) With greeting being "default parameter" that returns a greeting
//  message using the provided name and greeting.

function greetUser(name, greeting = "Hello") {
  return greeting + " " + name;
}

console.log(greetUser("Anchal"));
console.log(greetUser("Anchal", "Good Morning"));


//3.What would be the output and why? function greet(name = "Guest") {
 // return "Hello " + name;
//}

//console.log(greet(undefined));
//console.log(greet(null));
//console.log(greet(""));

function greet(name = "Guest") {
  return "Hello " + name;
}

console.log(greet(undefined));
console.log(greet(null));
console.log(greet(""));


//4.What would be output of the : console.log(0 || "Hello");
//console.log("" || "World");
//console.log("JS" && 100);
//console.log(null && "Test"); and why?

console.log(0 || "Hello"); //Hello
console.log("" || "World");// World
console.log("JS" && 100); // 100
console.log(null && "Test"); // null


//5.What would be the output and why: console.log(0 || 10);
//console.log(0 ?? 10);

//console.log(null || 20);
//console.log(null ?? 20);?

console.log(0 || 10); //10
console.log(0 ?? 10); //0

console.log(null || 20);//20
console.log(null ?? 20);//20

//6.Debug the code: function showMessage(message) {
  //const finalMessage = message || "No message provided";
  //return finalMessage;
//}

//console.log(showMessage(""));

function showMessage(message) {
  const finalMessage = message ?? "No message provided";
  return finalMessage;
}

console.log(showMessage(""));

//7.Write a nested for loop which would print: 1 1
//1 2
//2 1
//2 2
//3 1
//3 2

for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 2; j++) {
        console.log(i, j);
    }
}

//8. Write a function that prints numbers from 1 to 20:

//If number divisible by 3 → print "Fizz"
//If divisible by 5 → print "Buzz"
//If divisible by both → print "FizzBuzz"

function fizzBuzz() {

    for (let i = 1; i <= 20; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }

        else if (i % 3 === 0) {
            console.log("Fizz");
        }

        else if (i % 5 === 0) {
            console.log("Buzz");
        }

        else {
            console.log(i);
        }

    }

}

fizzBuzz();