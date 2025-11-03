/* Exercise 1: Complex Arithmetic and Standard Rules */
var complexArithmeticsol = 3 + 5 * (10 / 2) - (8 - 4); // equals 24
console.log("Exercise 1:", complexArithmeticsol);

/* Exercise 2: Case Sensitivity Test */
var projectIdentifier = "COMP484";
projectIdentifier = "JS_Advanced";
// 'projectIdentifier' and 'ProjectIdentifier' are different due to JavaScript case sensitivity
console.log("Exercise 2:", projectIdentifier); // JS_Advanced

/* Exercise 3: String Quoting Challenge */
var courseDescription = "The course is interactive and involves 'scripting' logic."; 
console.log("Exercise 3:", courseDescription); // The course is interactive and involves 'scripting' logic

/* Exercise 4: Escaping and Console Output */
var errorMessage = 'An internal server error occurred: \"Access Denied\"';
console.log("Exercise 4:", errorMessage); // An internal server error occurred: "Access Denied"

/* Exercise 5: Type Coercion with Non-Plus Operators */
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB; 
var resultMultiplication = valueA * valueB; 
console.log("Exercise 5 part 1:", resultSubtraction); // 6
console.log("Exercise 5 part 2:", resultMultiplication); // 40
console.log("Exercise 5 part 3:", typeof valueA); // number
console.log("Exercise 5 part 4:", typeof valueB); // string
// typeof valueB remains as "string" since the variable's stored type haven't changed; coercion occured for the operation

/* Exercise 6: Understanding `null` and `undefined` Types */
var unassignedVar;
var explicitNull = null;
console.log("Exercise 6 part 1:", typeof unassignedVar); // undefined
console.log("Exercise 6 part 2:", typeof explicitNull); // object
// historical bug/quirk retained for backward compatibility 
// `null` is actually its own primitive representing the intentional absence of any object value, but `typeof` reports "object"

/* Exercise 7: Complex Arithmetic and Standard Rules */
var isBlocking = true;
console.log("Exercise 7 part 1:", typeof isBlocking); // boolean
isBlocking = "true";
console.log("Exercise 7 part 2:", typeof isBlocking); // string

/* Exercise 8: Complex Arithmetic and Standard Rules */
// var 1stPlace = "gold";  can't start an identifier with a number
// var user name = "alice";  spaces aren't allowed in identifiers
// var total$% = 100;  percent sign (%) is not allowed in the identifier names (only $, _ and letters/numbers after the first char)

/* Exercise 9: Complex Arithmetic and Standard Rules */
var counterValue = 50;
counterValue /= 5; // 10
counterValue -= 3; // 7
console.log("Exercise 9:", counterValue); // 7

/* Exercise 10: Complex Arithmetic and Standard Rules */
var x = 10;
var y_post = x++; // y_post gets the original value of x (10), then x increments to 11
console.log("Exercise 10 y_post:", y_post); // 10
console.log("Exercise 10 x after x++:", x); // 11

x = 10;
var z_pre = ++x; // x increments first to 11, then z_pre gets the incremented value 11
console.log("Exercise 10 z_pre:", z_pre); // 11
console.log("Exercise 10 x after ++x:", x); // 11
// postfix (x++): returns the value, then increments
// prefix (++x): increments first, then returns the incremented value

/* Exercise 11: Complex Arithmetic and Standard Rules */
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean)
    console.log("Exercise 11: 0 and false are loosely equal with ==");
// javaScript coerces types. `false` is coerced to 0 for numeric comparison, so 0 == 0 (false) is true

/* Exercise 12: Strict Inequality Test */
var versionA = 10.0;
var versionB = "10.0";
if (versionA !== versionB)
    console.log("Exercise 12: versionA and versionB are NOT strictly equal (===)");
else
    console.log("Exercise 12: versionA and versionB are strictly equal");

/* Exercise 13: Logical OR and AND Combination */
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;
if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) // (isLoggedIn == true AND isSubscriber == true) OR (isLoggedIn == true && isTrialExpired == false)
    console.log("Exercise 13: Access granted");
else
    console.log("Exercise 13: Access denied");

/* Exercise 14: Simulating XOR using Nested Conditionals */
var conditionA = true;
var conditionB = false;
if ((conditionA && !conditionB) || (!conditionA && conditionB)) // (conditionA == true AND conditionB == false) OR (conditionA == false AND conditionB == true)
    console.log("Exercise 14: XOR Success");
else
    console.log("Exercise 14: XOR Fail");

/* Exercise 15: Converting IF/ELSE to Ternary Operator */
var scriptLoadType = "deferred";
var loadStatus;
if (scriptLoadType === "deferred")
    loadStatus = "Non-blocking";
else
    loadStatus = "Potentially Blocking";
console.log("Exercise 15 part 1:", loadStatus); // Non-blocking
//  variable                    condition                      if condition true   if condition false
var loadStatusTernary = (scriptLoadType === "deferred") ? "Non-blocking" : "Potentially Blocking"; // if scriptLoadType equals "deferred" assign loadStatusTernary "Non-blocking" else assign "Potentially Blocking"
console.log("Exercise 15 part 2:", loadStatusTernary); // Non-blocking

/* Exercise 16: Commenting and Code Structure */
function calculateRenderTime() {
    /*
      multi-line comment explaining function:
      calculate the time taken to parse HTML and execute JavaScript that affects initial render. This could combine DOM parsing time + script execution time
    */

    // single line comment inside the function body describing an internal step.
}

/* Exercise 17: Date Object Formatting Challenge (MM/DD/YYYY) */
var today = new Date();
var month = today.getMonth() + 1; // months are zero-indexed
var day = today.getDate();
var year = today.getFullYear();
// add leading 0 (MM and DD)
if (month < 10)
    month = "0" + month;
if (day < 10)
    day = "0" + day;
console.log("Exercise 17:", "Today is " + month + "/" + day + "/" + year); // 11/02/2025

/* Exercise 18: Mixed Type Arithmetic Explanation */
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2; // numeric + string -> string concatenation -> "205"
var diffResult = val1 - val2; // subtraction coerces "5" to 5 (number) -> numeric subtraction -> 15
console.log("Exercise 18 part 1:", sumResult); // 205
console.log("Exercise 18 part 2:", diffResult); // 15
/*
    the `+` operator performs string concatenation if either operand is a string, so 20 + "5" -> "205"
    other arithmetic operators (like -) force numeric conversion, so 20 - "5" -> 15 after coercion
*/

/* Exercise 19: Conditional based on Type Check */
var dataInput = 484;
if (typeof dataInput === "number")
    console.log('Exercise 19: Input is numeric.');
else {
    dataInput = true;
    console.log('Exercise 19: dataInput type after reassignment:', typeof dataInput);
}

/* Exercise 20: Simulating DOM Manipulation Timing Failure (Conceptual) */
var h1 = document.createElement('h1');
h1.innerHTML = "Interactive Layer Loaded";
document.body.appendChild(h1);