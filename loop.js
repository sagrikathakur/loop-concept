

// if i want to loop numbers from 1 to 9
for(let i=1; i<=9 ; i++){
  console.log(i);
}
// if i want to loop numbers from 9 to 1

for(let i= 9 ; i >=1 ; i--){
  console.log(i)
}
// if i want to print even numbers
for(let i=0; i<=20; i +=2){
  console.log(i)
}
// multiplication//
for (let i = 1 ; i <=10 ; i++){
  console.log(`5 ✖️ ${i} = ${5*i}`);
}
// stars
for (let i = 1; i <= 5; i++) {
  let stars = "";

  for (let j = 1; j <= i; j++) {
    stars += "*";
  }

  console.log(stars);
}
// pattern
for (let i = 1; i<=8; i++){
  let fun = '';
  for(let j=1 ; j<=i ; j++){
    fun +='*';
  }
  console.log(fun);
}
//while loop//
// form validation//
// let password = '' ;
// while (password.length <8){
//   password = prompt (' enter a password with at least 8 characters');
// }
//login retry system//
// let attempts = 0;
// let loggedIn = false;
// while (attempts < 3 && !loggedIn){
//   let input = prompt (' enter your password');
//   if (input === 'mypassword'){
//     loggedIn = true;
//     console.log(' login successful');
//   } else {
//     attempts++;
//     console.log(` incorrect password. You have ${3 - attempts} attempts left.`);
//   }
// }
// checking cart items//
// let cart = ['apricot' , 'momo' , 'beef'];
// let i = 0;
// let total = 0;

// while (i < cart.length) {
//   total += cart[i];
//   i++;
// }
// console.log(` Total items in cart: \n ${total}`);



// do-while other//
let confirmSubmit;

do {
  confirmSubmit = prompt("Type YES to submit the form");
} while (confirmSubmit !== "YES");
// for of loop//
let colors = ["red", "blue", "green"];

for (let color of colors) {
  console.log(color);
}
let name = "momo";

for (let letter of name) {
  console.log(letter);
}
