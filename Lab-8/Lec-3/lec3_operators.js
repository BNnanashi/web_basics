var x = 5;
console.log(-x);
console.log(+"42");
console.log(!true);
console.log(typeof x);
x++;
x--;
console.log(x);

console.log(7 + 3, 7 - 3, 7 * 3, 7 / 2, 7 % 3);
console.log("Hello, " + "world");
console.log(5 > 3, 5 < 3, 5 >= 5, 5 <= 4);
console.log(5 == "5", 5 === "5", 5 != "5", 5 !== "5");
console.log(true && false, true || false);
console.log(6 & 3, 6 | 3, 6 ^ 3, 1 << 3, 16 >> 2);
var y = 10;
y += 5;
y -= 3;
y *= 2;
console.log(y);

var age = 20;
console.log(age >= 18 ? "повнолітній" : "неповнолітній");
var mark = 85;
console.log(mark >= 90 ? "A" : mark >= 70 ? "B" : "C");

var line1 = "Нехай завжди буде сонце,";
var line2 = "Нехай завжди буде небо,";
var Line3 = "Нехай завжди буде мама";
var Line4 = "Нехай завжди буду я";

var song = line1.concat("\n", line2, "\n", Line3, "\n", Line4);
console.log(song);
