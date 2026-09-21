# JavaScript Conditional Statements: Teaching a Program to Decide

Programs do not think like people, but they can still make decisions. A food-delivery app decides whether delivery is available. A game decides whether a player has won. A login page decides whether to show an account or an error message. In JavaScript, these decisions are made with **conditional statements**.

This guide starts from zero. Read the examples slowly, change the values, and run them in your browser console. Conditional statements become much easier once you see the same pattern a few times: **ask a question, get `true` or `false`, then choose what to do.**

```mermaid
flowchart LR
    A[JavaScript receives a value] --> B{Is the condition true?}
    B -->|Yes / true| C[Run the true branch]
    B -->|No / false| D[Run the false branch or continue]
```

> **How to read the diagram:** A diamond is a question. JavaScript follows only one path from that diamond. It does not run both branches of one `if...else` decision.

## 1. Conditions: Questions JavaScript Can Answer

A **condition** is an expression whose result is either `true` or `false`. These two values are called **booleans**. Think of them as the answers “yes” and “no” that JavaScript understands.

```javascript
let age = 20;

console.log(age >= 18); // true
console.log(age < 18);  // false
```

The first question asks, “Is `age` greater than or equal to 18?” Because `20` meets that rule, the answer is `true`. The second asks whether `20` is less than `18`, so the answer is `false`.

The comparison operators you will use most often are:

| Operator | Meaning | Example | Result |
| --- | --- | --- | --- |
| `===` | exactly equal to | `age === 20` | `true` |
| `!==` | not exactly equal to | `age !== 20` | `false` |
| `>` | greater than | `age > 18` | `true` |
| `<` | less than | `age < 18` | `false` |
| `>=` | greater than or equal to | `age >= 20` | `true` |
| `<=` | less than or equal to | `age <= 19` | `false` |

Use `===` for equality in new JavaScript code. It checks both value and type, which prevents surprising conversions.

```javascript
console.log(5 === 5);    // true: same value and same type
console.log("5" === 5);  // false: a string is not a number
```

## 2. Your First Decision: `if`

An `if` statement says: “Run this block only when the condition is true.” The code inside the curly braces is called a **block**. If the condition is false, JavaScript skips that block and continues after it.

```javascript
if (condition) {
  // This code runs only when condition is true.
}
```

Here is a small example. A shop gives free shipping only when an order reaches ₹500.

```javascript
let orderTotal = 650;

if (orderTotal >= 500) {
  console.log("Free shipping unlocked!");
}

console.log("Thanks for shopping.");
```

The first message appears because `650 >= 500` is `true`. The second message is outside the `if` block, so it appears every time. Now change `orderTotal` to `350`. The free-shipping message disappears, but “Thanks for shopping.” still appears.

```mermaid
flowchart TD
    A[orderTotal = 650] --> B{orderTotal >= 500?}
    B -->|true| C[Print Free shipping unlocked]
    B -->|false| D[Skip this message]
    C --> E[Print Thanks for shopping]
    D --> E
```

### A condition can use a boolean variable

Sometimes the question has already been answered and stored as `true` or `false`. In that case, place the boolean variable directly in the `if` statement.

```javascript
let isRaining = true;

if (isRaining) {
  console.log("Take an umbrella.");
}
```

Writing `if (isRaining)` is usually clearer than writing `if (isRaining === true)`. Both work, but the shorter form reads naturally: “if it is raining.”

## 3. Choosing Between Two Paths: `if...else`

An `if` statement gives JavaScript permission to do something. An `if...else` statement gives it two alternatives. One block runs when the condition is true; the other runs when it is false. Exactly one of the two blocks will run.

```javascript
if (condition) {
  // Runs when condition is true.
} else {
  // Runs when condition is false.
}
```

Imagine a cinema rule: people aged 13 or over may enter a particular film.

```javascript
let age = 11;

if (age >= 13) {
  console.log("You may enter the film.");
} else {
  console.log("Please choose a family-friendly film.");
}
```

Here `11 >= 13` is false, so JavaScript skips the first block and runs the `else` block. If you change `age` to `15`, the first block runs instead.

Another common use is checking whether a number is even or odd. The `%` operator gives the remainder after division. An even number has remainder `0` when divided by `2`.

```javascript
let number = 7;

if (number % 2 === 0) {
  console.log(number + " is even.");
} else {
  console.log(number + " is odd.");
}
// 7 is odd.
```

## 4. More Than Two Choices: `else if`

Life is often more complicated than yes or no. A score may be excellent, good, passing, or failing. For this kind of decision, JavaScript lets you add `else if` branches between `if` and `else`.

```javascript
if (firstCondition) {
  // First possible result
} else if (secondCondition) {
  // Another possible result
} else {
  // Result when nothing above was true
}
```

JavaScript checks the conditions **from top to bottom**. Once it finds a condition that is true, it runs that block and skips the rest of the chain. This “first match wins” rule is the most important thing to remember about `else if`.

```javascript
let score = 83;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}
// Grade: B
```

For `score = 83`, `score >= 90` is false. JavaScript then checks `score >= 80`, which is true, prints `Grade: B`, and stops checking the chain.

```mermaid
flowchart TD
    A[score = 83] --> B{score >= 90?}
    B -->|no| C{score >= 80?}
    B -->|yes| G[Grade A]
    C -->|yes| D[Grade B]
    C -->|no| E{score >= 70?}
    E -->|yes| F[Grade C]
    E -->|no| H[Keep checking lower grades]
```

### Put narrow rules before broad rules

Order matters when conditions overlap. This version has a bug:

```javascript
let score = 95;

if (score >= 60) {
  console.log("You passed.");
} else if (score >= 90) {
  console.log("Excellent score!");
}
```

It prints `You passed.` The first condition is already true for `95`, so JavaScript never reaches the excellent-score check. Put the more specific or higher threshold first:

```javascript
if (score >= 90) {
  console.log("Excellent score!");
} else if (score >= 60) {
  console.log("You passed.");
}
```

### Combining questions with `&&`, `||`, and `!`

You can build a larger condition from smaller questions.

| Operator | Read it as | Example |
| --- | --- | --- |
| `&&` | and — both must be true | `age >= 18 && hasLicense` |
| `||` | or — at least one must be true | `isSaturday || isSunday` |
| `!` | not — reverses true/false | `!isLoggedIn` |

```javascript
let age = 22;
let hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("You may drive.");
} else {
  console.log("You cannot drive yet.");
}
```

The message appears only when both requirements are met. If either `age >= 18` or `hasLicense` is false, the `else` block runs.

## 5. Conditions Inside Conditions: Nesting

You can put one conditional inside another. This is called a **nested conditional**. It is useful when the second question matters only after the first question has been answered.

For example, a website should first check whether someone is logged in. Only then does it need to check that person’s role.

```javascript
let isLoggedIn = true;
let role = "admin";

if (isLoggedIn) {
  if (role === "admin") {
    console.log("Welcome, admin. You can manage users.");
  } else {
    console.log("Welcome back. You have standard access.");
  }
} else {
  console.log("Please log in first.");
}
```

Nested code is valid, but too many levels make programs hard to read. When two checks are simply requirements for the same action, combining them with `&&` can be clearer:

```javascript
if (isLoggedIn && role === "admin") {
  console.log("You can manage users.");
}
```

Choose the version that best explains the rule. The nested version is helpful when you want different messages for each situation; the combined version is good for one shared result.

## 6. Exact Named Options: `switch`

Use `switch` when one value needs to be compared with several **exact** choices. A menu choice, day name, or traffic-light colour is a good fit. For ranges such as “score greater than 80,” use `if...else if` instead.

```javascript
switch (valueToCheck) {
  case firstValue:
    // Runs when valueToCheck === firstValue
    break;
  case secondValue:
    // Runs when valueToCheck === secondValue
    break;
  default:
    // Runs when no case matches
}
```

This example chooses a message based on a traffic light’s exact colour:

```javascript
let light = "yellow";

switch (light) {
  case "red":
    console.log("Stop.");
    break;
  case "yellow":
    console.log("Prepare to stop.");
    break;
  case "green":
    console.log("Go when it is safe.");
    break;
  default:
    console.log("That is not a recognised traffic-light colour.");
}
// Prepare to stop.
```

JavaScript compares `light` with each `case` using strict equality, like `light === "red"`. When it finds `"yellow"`, it begins running that case. The `break` then exits the `switch`.

```mermaid
flowchart TD
    A[light = yellow] --> B{Which exact case matches?}
    B -->|red| C[Print Stop]
    B -->|yellow| D[Print Prepare to stop]
    B -->|green| E[Print Go safely]
    B -->|no match| F[Run default message]
```

### Why `break` matters

Without `break`, JavaScript continues into the next case. This is called **fall-through**. It is often an accidental bug:

```javascript
let fruit = "apple";

switch (fruit) {
  case "apple":
    console.log("Apple selected.");
  case "banana":
    console.log("Banana selected.");
}
// Apple selected.
// Banana selected.  <-- probably not wanted
```

Add `break` after a case when its work is complete. Fall-through is useful only when you deliberately want cases to share an outcome:

```javascript
let day = "Saturday";

switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("It is the weekend.");
    break;
  default:
    console.log("It is a weekday.");
}
```

## 7. Truthy and Falsy Values

JavaScript can use values other than `true` and `false` in a condition. It converts them to a boolean first. Values that behave like `true` are called **truthy**; values that behave like `false` are called **falsy**.

The falsy values are:

```javascript
false
0
""          // an empty string
null
undefined
NaN
```

Everything else is truthy, including non-empty strings and arrays. For example:

```javascript
let username = "Aarav";

if (username) {
  console.log("A username was provided.");
}
```

Because `"Aarav"` is a non-empty string, it is truthy. If `username` were `""`, the block would not run.

> **Be careful:** `"0"` and `"false"` are non-empty strings, so both are truthy. If you need an exact check, write one: `if (status === "active")` or `if (count === 0)`.

## 8. The Ternary Operator: A Compact Two-Way Choice

The ternary operator is a short form for a very small `if...else` decision. It is best when you need to choose one value, often while assigning a variable or returning a value from a function.

```javascript
condition ? valueWhenTrue : valueWhenFalse;
```

```javascript
let isMember = true;
let discount = isMember ? 20 : 5;

console.log("Your discount is " + discount + "%.");
// Your discount is 20%.
```

The ternary statement above means exactly this:

```javascript
let discount;

if (isMember) {
  discount = 20;
} else {
  discount = 5;
}
```

For a short, obvious decision, the ternary form is pleasant to read. For several conditions or several lines of work, prefer `if...else`; it is kinder to the next person reading the code, including future you.

## 9. A Complete Example: Delivery Fee Rules

Let’s combine the ideas in one small program. The rules are:

- Orders of ₹500 or more get free delivery.
- Orders from ₹250 to ₹499 have a ₹40 delivery fee.
- Smaller orders have a ₹70 delivery fee.

```javascript
let orderTotal = 320;
let deliveryFee;

if (orderTotal >= 500) {
  deliveryFee = 0;
} else if (orderTotal >= 250) {
  deliveryFee = 40;
} else {
  deliveryFee = 70;
}

console.log("Delivery fee: ₹" + deliveryFee);
// Delivery fee: ₹40
```

Notice the order of the conditions. `orderTotal >= 500` must come first. An order of ₹600 also meets the rule `orderTotal >= 250`; if that broader rule came first, the program would incorrectly charge ₹40.

Try these values one at a time: `600`, `320`, and `120`. Predict the delivery fee before you run the program. Making a prediction is one of the fastest ways to learn programming.

## 10. Mistakes Beginners Make (and How to Avoid Them)

### Using `=` instead of `===`

One equals sign **assigns** a value. Three equals signs **compare** values. This is a very common and important difference.

```javascript
let age = 20;

if (age = 18) { // Wrong: changes age to 18
  console.log("This condition is confusing.");
}
```

Write a comparison instead:

```javascript
if (age === 18) {
  console.log("Age is exactly 18.");
}
```

### Accidentally using `==`

`==` tries to convert values before comparing them. This can make a string and a number appear equal.

```javascript
console.log("5" == 5);  // true — JavaScript converts the string
console.log("5" === 5); // false — string and number are different types
```

Use `===` and `!==` by default. They make your intention explicit.

### Forgetting that only the first matching `else if` runs

If a value can match more than one condition, put the most specific condition first. The grade and delivery examples above show this rule in action.

### Missing `break` in a `switch`

Unless you intentionally want fall-through, finish each `case` with `break`. Always include `default` when a helpful fallback message exists.

### Comparing values of the wrong type

Data from a form is often a string. The value `"18"` is not strictly equal to the number `18`.

```javascript
let ageFromForm = "18";

console.log(ageFromForm === 18); // false

let numericAge = Number(ageFromForm);
console.log(numericAge === 18);  // true
```

## 11. Practice: Build Confidence One Step at a Time

Try each exercise before looking at the hint. Run your answer in the browser console.

1. Create `let temperature = 32`. Print `"It is hot."` only when the temperature is above `30`.
2. Create `let number = -4`. Use `if...else` to print whether it is positive or negative. As a challenge, give `0` its own message with `else if`.
3. Create `let hour = 19`. Print `"Good morning"` before 12, `"Good afternoon"` before 18, and `"Good evening"` otherwise.
4. Create `let day = "Monday"`. Use `switch` to print whether it is a weekday or weekend. Group Saturday and Sunday together.
5. Create `let hasTicket = true` and `let hasId = false`. Print whether a person may enter an event. Both conditions must be true.

### One possible answer to exercise 2

```javascript
let number = -4;

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}
```

## 12. Quick Recap

Conditional statements let JavaScript choose a path based on a condition.

- Use `if` when code should run only for a true condition.
- Use `if...else` when there are two possible paths.
- Use `if...else if...else` when there are several rules; JavaScript uses the first true rule.
- Use `switch` for several exact values of one expression, and remember `break`.
- Use `===` and `!==` for dependable comparisons.
- Use `&&`, `||`, and `!` to combine or reverse conditions.
- Use a ternary operator only for a short, clear two-way choice.

The habit to carry forward is simple: state the rule in plain language, turn it into a condition, and test it with a few different values. That is how you teach your JavaScript program to make reliable decisions.
