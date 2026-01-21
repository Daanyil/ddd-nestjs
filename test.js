console.log(1);
setTimeout(() => console.log(2), 1000);
new Promise((resolve) => resolve(console.log(3)));
setTimeout(() => console.log(4), 1);
setTimeout(() => console.log(5), 0);
new Promise((resolve) => resolve(console.log(6)));
console.log(7);