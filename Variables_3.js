const x = 20;
if (true) {
    const y = 25;
    console.log(x); // 20
    console.log(y); // 25
    x = 15; // TypeError: Assignment to constant variable
}
console.log(y); // ReferenceError: y is not defined