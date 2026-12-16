var foo = 1;
function bar() {
  if (!foo) {
    var foo = 10;
  }
  console.log(foo);
}
bar();

var a = 1;
function b() {
  a = 10;
  return;
  function a() {}
}
b();
console.log(a);

var a2 = 1;
function b2() {
  a2 = 10;
  return;
}
b2();
console.log(a2);
