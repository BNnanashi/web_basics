var varString = "Привіт";
var varNumber = 42;
var varBoolean = true;
var varNull = null;
var varUndefined;
var varObject = { name: "Іван", age: 20 };
var varArray = [1, 2, 3];
var varFunction = function () { return 1; };

console.log("рядок:", typeof varString);
console.log("число:", typeof varNumber);
console.log("boolean:", typeof varBoolean);
console.log("null:", typeof varNull);
console.log("undefined:", typeof varUndefined);
console.log("об'єкт:", typeof varObject);
console.log("масив:", typeof varArray);
console.log("функція:", typeof varFunction);


var str = "123";
var num = 456;
console.log("До:", str, typeof str, "|", num, typeof num);
var temp = str;
str = num + "";   // число -> рядок
num = +temp;      // рядок -> число
console.log("Після:", str, typeof str, "|", num, typeof num);


var s = "5";
var n = 5;
console.log("'5' == 5  :", s == n);
console.log("'5' === 5 :", s === n);


var key = 7;
var secret = 1234;

var encrypted = secret * key;
var decrypted = encrypted / key;
console.log("Множення:", secret, "->", encrypted, "->", decrypted);


var enc2 = secret ^ 999;
var dec2 = enc2 ^ 999;
console.log("XOR:", secret, "->", enc2, "->", dec2);


function shiftDigits(text, shift) {
  var result = "";
  for (var i = 0; i < text.length; i++) {
    var digit = Number(text[i]);
    result = result + ((digit + shift + 10) % 10);
  }
  return result;
}
var enc3 = shiftDigits("1234", 3);
var dec3 = shiftDigits(enc3, -3);
console.log("Зсув цифр:", "1234", "->", enc3, "->", dec3);
