//  const shyam = require("./xyz");
// console.log("hello",shyam);
// console.log("Hello,ayush");
// console.log("3+4="+(3+4));
// console.error("this is error message");
// console.warn("this is warning");
// console.info("this is information msg");
// console.debug("this is a debug message");
// console.log(process.platform);
// console.log(global.Lnumber);
// global.Lnumber ="55";
// console.log(global.Lnumber);
// process.on('exit',function(){
//      console.log('good')
// })

// const { EventEmitter } = require("events");
// const eventEmitter = new EventEmitter();
// eventEmitter.on("lunch" , () => {
//     console.log("welcome");
// });
// EventEmitter.emit("lunch");
const os = require("os");
console.log("Free Memory: ", os.freemem());
console.log("Total Memory: ", os.totalmem());
console.log("Platform: ", os.platform());
console.log("Architecture: ", os.arch());
console.log("CPU Info: ", os.cpus());
console.log("Home Directory: ", os.homedir());
console.log("Host Name: ", os.hostname());