function maxSubarray(arr) {
  var bestSum = arr[0];
  var bestStart = 0;
  var bestEnd = 0;

  for (var start = 0; start < arr.length; start++) {
    var sum = 0;
    for (var end = start; end < arr.length; end++) {
      sum = sum + arr[end];
      if (sum > bestSum) {
        bestSum = sum;
        bestStart = start;
        bestEnd = end;
      }
    }
  }
  return arr.slice(bestStart, bestEnd + 1);
}
var best = maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
console.log("Підмасив:", best);

function addBig(a, b) {
  var result = "";
  var carry = 0;
  var i = a.length - 1;
  var j = b.length - 1;

  while (i >= 0 || j >= 0 || carry > 0) {
    var sum = carry;
    if (i >= 0) { sum = sum + Number(a[i]); i--; }
    if (j >= 0) { sum = sum + Number(b[j]); j--; }
    result = (sum % 10) + result;
    carry = Math.floor(sum / 10);
  }
  return result;
}
console.log(addBig("999", "1"));
console.log(addBig("123456789012345678901234567890", "987654321098765432109876543210"));

function difference(first, second) {
  var rest = second.slice();
  var result = [];

  for (var i = 0; i < first.length; i++) {
    var found = rest.indexOf(first[i]);
    if (found === -1) {
      result.push(first[i]);
    } else {
      rest.splice(found, 1);
    }
  }
  return result;
}
console.log(difference([1, 1, 2, 3], [1, 3]));
console.log(difference([1, 1, 1, 2], [1, 1, 5]));
