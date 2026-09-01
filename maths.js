// function add(a, b){
//     return a+b;
// }
// function sub(a, b){
//     return a-b;

// }
// module.exports = {add, sub};


console.log("1.start");

setTimeout(() => {
    console.log("2.setTimeout");
}, 0);

setImmediate(() => {
    console.log("3.setImmediate");
});

process.nextTick(() => {
    console.log("4.process.nextTick");
});


