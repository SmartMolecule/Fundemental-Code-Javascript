 //<==*Data Types*==>
// all of notes and codes we write about here are Data Types

// some of the lessons we can do it with JavaScript

// let JavaScript = true
// console.log(typeof JavaScript);
// console.log(typeof false);
// console.log(typeof "Hello");
// console.log(typeof 24);

// dynamic types
// let solve = 23
// console.log(typeof solve);
// console.log(solve);
//
// solve = "hello"
// console.log(typeof solve);
// console.log(solve);

//<====buggggggs = null is undefined ====>
//console.log(typeof null);

// <====  let & var & const ====>
// let age = 30;
// age = 31;
// console.log(age);
// console.log(typeof age);

// var firstname = "subzero";
// console.log(firstname);
// console.log(typeof firstname);

// :) let and var is as same as in the test
// but we have a some of diffrent like let is block scope and var is funcrion scope (:
//
// const years = 1990;
// console.log(years);
// console.log(typeof years);
// Mistakes of const
// years = 1919;
// console.log(years);
// console.log(typeof years);

// Basic operator : mathematical opearator , assignment operator , comparison operator , logical operator and other.

//mathematical operator
// const now = 2025;
// const abol = now - 1991;
// const fazl = now - 1984;
// console.log(abol , fazl);
// console.log(abol*2 , fazl **2);
// example for salamti  plus:))))))))))
// const firstName = "Mohammad";
// const lastName = "Mehdi or Mahdi";
//ordinary
// console.log(firstName, lastName);
// ordinary with space
// console.log(firstName, ' ' ,lastName);

// assignment operator : if i talk about thid operator i must say this operator work like math operatot but the diffrenet thing is , forexample both of them calculate but in assingment operator we have a var or const or like that (that means we push codes in var or const or let or other things)

// assignment operator
// let x = 10+5; //answer=15
// x += 10;  //that means x= x+10 and the answer=25
// x *= 2; //that means x=x*2 and that answer=50
// console.log(x);

// comparison operator
// comparison that means compare one thing that the other thing (something)
// the sign we use them : <= , >= , < , >

// const now = 2025
// const abol = now - 1991;
// const fazl = now - 1984;
// console.log(abol < fazl);
// const isfullAge = abol >= 18;
// console.log(now-1991 >= now-1984);

// <=== String and Template literals ===>
// this lesson we have a single cotation and double cotation in JavaScript and in the new version we have a Template literals in Esc6. basically works like string but it can be more useful than on or two string

//  String
// these are true const and do not worry about single or double cotation in your const
// Important = you must know about cotation for what do it works? because some place we have a function and conditional status and if we do not have any accure in what we write we should get a Error in codes

// const firstname = 'samand';
// const job = "teacher";
// const  birthyear= "1991";
// const years = "2037";
// const jonas = "I'm"+ ' ' + firstname + ", a" + '' + (years - birthyear)+ 'years old' +' '+ job + '!' ;
// console.log(jonas);

//Template  = symbol ` `  : we need this symbol to tell JavaScript we work with Template
// Template = when we want to additional variable we must use dollar sign ($) and then use {}
// example :
// const firstname = 'samand';
// const job = "teacher";
// const  birthyear= "1991";
// const years = "2037";
// const newjonas = `I'm ${firstname}, a ${years-birthyear} years old ${job} !`;
// console.log(newjonas);

//    \n\ ==> this symbol mean new line but we use for string. because Template do not need to say it please go a new line and this one is a good property
// example :
// console.log( "saman \n\  kojaie in shahre to");
// console.log(`saman
// kojaie in share to`) ;

// The New lesson about if and else statement
// if is a function and we have a condition and the part of the code we write in to
// if (condition) {    } else{    }
// now we see the structure in line 157. one condition for if and if the conditon is true we can excute code that we wrote in { } and if the conditon is not true(false) we excute the else that we wrote it .

// const age= 25 ;
// const years = 2025-2024;
// if (2025-2005 <= 25) {
// console.log("ok you can work until know")
// } else {
// console.log(`sorry your age is too young please go on and back ${years} years.`);
// };

// one example of the let can be wonderful for me and others
// const birthyear = 1991;
// let century;
// if (birthyear <=2000) {
// century = 20
// } else {
// century = 21
// };
// console.log(century);

// Description conversion and corecion
// conversion = when we manually type from one type another
// coercion = JavaScript automatically converts type behind the scense for us

// Type of conversion
// give a number instead of string
// input we use to give some information on web page and we use input now for year that get from the user interface like one information for input field
// input field:
// const inputyear = '1991';
// Numer() : that means we have a number in inputyear but it is string for now and we need a number function to show a number
// you see in line145 to diffrent type of inputyear with Number function and without Number function
//point : we write Number with capital N and it is important
// console.log(Number(inputyear) , inputyear);

// example of Number function : Number()
// console.log(Number(inputyear)+18);  //==> this line means 1991+18=2001

// if we type string in Number function we see a NaN Error
// NaN Error: that means Not a Number
// console.log(Number('john'));
// we can see in line209 to type of NaN
// but it is not true completely because the answer show you NaN means Number and it is not true
// // The correct mean for NaN : invalid Number =>means that was not a number it like be a string or ...
// console.log(typeof NaN);

// we can do the oposite (give a string instead of number )
// when we write String we must be patient string writing: S with tring and S must be a capital
// console.log(String(23), 23);

//  type coercion : in this type we see automatically codes.actually we do not see a codes that JavaScript wrote it but we can use them or change it
// one more thing we saw in all of the JavaScript is plus  with string
// example : 10+"10"
// you guess the answer is 20 but it is not correct and you see 1010 because the second ten is string
// point : only in plus we have a string between the number and in the usually calculate JavaScript read number and we do not have any string the calculate
// console.log("I'm" + ' '+  23 +' '+ "years old");
// console.log ("23" + 23);
// console.log("12" - 10 + 2);
// you can see a strange thing  in  code down and that is not intuitive but as i say in line 220 to 224 we can see the amazing answer
// let n = '1' + 1;  //11
// n = n - 1; //11 - 1
// console.log(n); // show the answer : 10

// Truthly and falsy bolean
// 5 falsy values : 0 , '' , NaN , null , undefined
// example :
// console.log(Boolean(0));
// console.log(Boolean(''));
// console.log(Boolean({}));
// console.log(Boolean(null));
// console.log(Boolean(NaN));
// console.log(Boolean(undefined));
//some example that i show you under the line (line248 به بعد) you see one bugs and one true example
// one example : we write one value (money = 0) and then we write one function(if) and get a condition and else but we see this codes run and excute else because 0 is in the falsy value but if we want to perform to the if condition we must change a numbet of money like (money = 123)
// let money = 0;
// if (money) {
// console.log("you should be careful to spend money ");
// } else {
// console.log("oh sorry bro you don't have any money now and have a lot of pay please come back at home and find a job");
// }
// one bug example:
//  in this example we have a scenario and the value is zero. actually that is true zero is a falsy value but it was that time we do not have any scenario for condition or ...
// point : both have the same answer, which is else
// let height;
// if (height) {
// console.log("Ye this one is defined");
// } else {
// console.log("oh noo undefined");
// }
// let height1=0
// if (height1) {
// console.log("Ye this one is defined");
// } else {
// console.log("oh noo undefined");
// }

// Equality == vs ===

// const age = 18 ;
// if(age ===18) console.log("aha you know the meaning of 18, aren't you? :D");
// if (age==18) console.log("oh my god are you sure about age :I");

// another function is promt
// propmt : it can be show you a winfow and ask you bout what do we need? some how  it is kind of an answer for information and completion.
// const favourite = prompt("what is your favorite Number?");
// console.log(favourite);
// if (favourite == 23) { //'23' == 23
// console.log(`Good but i do not like it. haaaaaaaaahahahah,${favourite} haa hahaha`);
// }

// const favourite1 = prompt("what is your favorite Number?");
// console.log(favourite1);
// if (favourite1 === 23) { //23 === 23
// console.log(`Good but i do not like it. haaaaaaaaahahahah,${favourite1} haa hahaha`);
// }else if (favourite === 25) {
// console.log("helllllllllo my friend good morning in to the line 290")
// }else{
// console.log("oops sorry my science too23")
// }

// Different operator :  !==
// const color = prompt (" what is your favourite color?");
// if (color !== "red") console.log("Why not red ? why The "+ ' ' + (color) + ' '+ "color" );

// Boolean logic : AND /  OR /   NOT
// AND : true when all are true  (if we have one false all of the possible solution are false)
// OR : true when one is true  (if both of them are false we have a false and other solution always are true )
// NOT : inverts true/false value (like boolean we have a one true or false that is condition for NOT)

// Logical operators
// a sign boolean logical
//  &&  ==> and   /     || ==>  Or   /       ! ==> Not
//  we can add a lot of boolean logical like plus and mines ...
// const hastired = true // A
// const hassleep = false  // B
// const hasmoney = false // C
// const hashome = true // D
// console.log(hastired && hashome);   //Reason answer true in line 315
// console.log(hastired && hasmoney && hassleep); //Reason answer false in line 315
// console.log(hasmoney || hasmoney || hastired); //Reason answer true in line 316
// i must to show you logical operator Not : when we use a sign of Not(!) in the code we say is not that means everything we have it we going to reserve it. forexample : const hasbit = true  ==> !hasbit =means not true (false)
// if (hashome && !hastired) //answer :  display else (false) ==> (Reason on line 336 about Not(!))
// {
// console.log("good!");
// } else {
// console.log("no matter");
// }




// lesson switch statement 
// in this lesson we learn abour switch statement. actually use less and less for now but it is easier to read code when you see it 
// how does it work? switch like other function or thing have a frame and in the frame we see a case and break in the end of cases . 
// why break ? if we forget to write break swich run another case .and this cycle run to end of swich
// how can we use it ==> just we can change the day in ==> (const day = "";) line 268 
// const day = "monday";

// switch (day) {
//   case "monday": //means ==> day === 'monday'
    // console.log("aha that is a true day for make a joke");
    // break;
//   case "Tuesday":
    // console.log("lol vs bold :D");
    // break;
//   case "thursday":
//   case "wednesday":
    // console.log(
    //   "ohhhh i do'nt know my brain is broken because in the morning to night i work a lot"
    // );
    // break;
//   case friday:
    // console.log("you bro we need more relax in this day");
    // break;
//   default:
    // console.log("no valid for day!");
    // break;
// }

// another write we can write if and else statement like switch and it will be work 
// but something is different like line 277 278 in swithch we have a to days at the same time but in the if and else statement we do not have two days at the same time for condition 
//  if and else statement:
// if (day === "monday") {
    // console.log("aha that is a true day for make a joke");
// } else if (day === "thursday"){
    // console.log(
    //   "ohhhh i do'nt know my brain is broken because in the morning to night i work a lot"
    // );
// } else if (day === "wednesday") {
    // console.log(
    //   "ohhhh i do'nt know my brain is broken because in the morning to night i work a lot"
    // );
// } else if(day === "friday"){
    // console.log("you bro we need more relax in this day");
// } else {
    // console.log("no valid for day!");
// }


// Statement and Expression 
// Expression = a piece of code that produces a value 
// example of Expression : 3 + 4 or 1991 or true && false && !true these are Expression this will in the end produce some bolean and value
// statement = like a bigger piece of code that is exacuted and which does not produce a value on itself 
// example of statement : if else statement

// Expression actually means a piece of code and we have it in the statement code and statement code basically whenever something ends with semicolon that is then statement 
// if (23>20) {
    // const str = '23it means good';  //Expression ==> '23it means good /statement is : all of the line code
// } 
// const me = 'jonas';
// console.log(`'I am ${2024-1991} years old ${me}`); // ==> ${2024-1991} and ${me} both of them are Expressions  and the line 322 all of them are statement



//The conditional(Ternary) : so far we have a 2 conditon ==> if else and switch and know we going to be a one way conditional(write a way if else statement in one line) and say name ternary (ternary operator)
// example:
// const age = 23
// age >=20 ? console.log("good") : console.log("hmm no problem try one year ");
// ternary why ? because we have a three part of operator . 1.condition(age >=20 ?) 2.if( console.log("good")) and 3.else(console.log("hmm no problem try one year "))
// we can store the condition in value
// example :
// const age = 23
// cost drink = age >= 20 ? console.log("good") : console.log("no!");













