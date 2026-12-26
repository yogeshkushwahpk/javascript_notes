# JavaScript Array Methods: Intermediate to Advanced Assignment

Prepared by Yogesh

## Instructions

- Use only the array methods taught in class, along with variables, functions, loops and conditions.
- Do not use map, filter, reduce, find, flat or Set.
- Write one function per question and print the result with console.log().
- Above each solution, add a comment explaining your logic in two or three lines.
- Your code must also work when the input values change. Do not hardcode the answers.

## Level 1: Intermediate

### Q1. Canteen queue

```javascript
var queue = ["Aarav", "Diya", "Kabir"];
```

Perform in order: Meera joins at the end, the first student is served, Rohan joins at the front, and the last student leaves. Print the queue joined with " > ".

**Expected:** `Rohan > Diya > Kabir`

### Q2. Remove duplicates

```javascript
var skills = ["HTML", "CSS", "JS", "HTML", "Node", "CSS"];
```

Create a new array with each skill only once, keeping the original order.

**Expected:** `["HTML", "CSS", "JS", "Node"]`

### Q3. Attendance tracker

```javascript
var days = ["P", "A", "P", "P", "A", "P"];
```

Print the first index of "P", the last index of "P", and an array of every index where "P" appears.

**Expected:** `0`, `5`, `[0, 2, 3, 5]`

### Q4. Split around the middle

Given `[1, 2, 3, 4, 5, 6, 7]`, print the left half, the middle element and the right half. Make it work for any odd length.

**Expected:** `[1, 2, 3]`, `4`, `[5, 6, 7]`

### Q5. Rotate right

Write `rotate(arr, k)` that moves the last element to the front k times.

**Expected:** `rotate([1, 2, 3, 4, 5], 2)` gives `[4, 5, 1, 2, 3]`. Think about what happens when k is 7.

### Q6. Palindrome check

Check whether an array reads the same from both ends, without changing the original array.

**Expected:** `["m","a","d","a","m"]` gives `true`, and `["n","o","d","e"]` gives `false`.

## Level 2: Upper intermediate

### Q7. Playlist manager

```javascript
var list = ["Song A", "Song B", "Song C", "Song D"];
```

Insert "Song X" after "Song B", replace "Song D" with "Song Y", then remove "Song A". Find positions using indexOf(), not fixed numbers.

**Expected:** `["Song B", "Song X", "Song C", "Song Y"]`

### Q8. Remove failing marks

```javascript
var marks = [35, 72, 28, 30, 90, 39, 55];
```

Remove every mark below 40 from the same array using splice().

**Expected:** `[72, 90, 55]`

**Think:** why might a simple forward loop skip a value?

### Q9. Two clubs

```javascript
var coding = [101, 102, 103, 104];
var robotics = [103, 104, 105, 101, 106];
```

Print (a) students in both clubs and (b) all students without repetition. Keep both original arrays unchanged.

**Expected:** `[101, 103, 104]` and `[101, 102, 103, 104, 105, 106]`

### Q10. Second highest

Find the second highest **distinct** value in `[45, 92, 78, 92, 88]` without using sort().

**Expected:** `88`

### Q11. Make teams

Write `makeTeams(arr, size)` that breaks an array into smaller arrays.

**Expected:** `makeTeams([1,2,3,4,5,6,7,8], 3)` gives `[[1,2,3], [4,5,6], [7,8]]`

### Q12. Predict the output

Write your answers first, then run the code. Explain every answer you got wrong.

```javascript
// Part A
var a = [1, 2, 3];
var b = a;
var c = a.slice();
b.push(4);
c.push(5);
a.reverse();
console.log(a, b, c);

// Part B
var n = [1, 100, 25, 3];
n.sort();
console.log(n);

// Part C
var x = [10, 20, 30, 40, 50];
var y = x.splice(1, 2);
var z = x.slice(1);
console.log(x, y, z);
```

## Level 3: Advanced

### Q13. Undo and redo

Build a text editor using two arrays, with functions `type(word)`, `undo()` and `redo()`. Typing a new word clears the redo history. Undo or redo on an empty history must do nothing.

Test: type Hello, type World, type JS, undo, undo, redo, type Node, redo.

**Expected:** `Hello World Node`

### Q14. Hospital queue

Normal patients join at the end. Emergency patients go ahead of all normal patients, but behind earlier emergency patients.

Test: normal A, normal B, emergency C, normal D, emergency E, serve, serve.

**Expected:** served `C` then `E`; waiting `["A", "B", "D"]`

### Q15. Live leaderboard

Scores arrive one at a time: `50, 80, 65, 90, 40, 75, 85`. After each score, keep only the top 5 in descending order. Use splice() to insert, and do not use sort().

**Expected final:** `[90, 85, 80, 75, 65]`

### Q16. Rotate the seating plan

Rotate this 3 x 3 grid clockwise into a new array.

```javascript
var seats = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
```

**Expected:** `[[7,4,1], [8,5,2], [9,6,3]]`

### Q17. Final challenge: result system

```javascript
var names = ["Jenil", "Mahir", "Yashvi", "Arjun", "Krishna"];
var marks = [72, 35, 91, 58, 84];
```

1. Remove students scoring below 40 from **both** arrays.
2. Add Meera with 66 marks.
3. Print a rank list, highest first, without changing the order of the two arrays. Do not use sort().
4. Print the topper's name and the class average.

**Expected ranks:** Yashvi 91, Krishna 84, Jenil 72, Meera 66, Arjun 58. **Topper:** Yashvi. **Average:** 74.2

## Marking scheme (50 marks)

| Section | Questions | Marks |
| --- | --- | --- |
| Level 1 | Q1 to Q6 (2 each) | 12 |
| Level 2 | Q7 to Q12 (3 each) | 18 |
| Level 3 | Q13 to Q17 (4 each) | 20 |
