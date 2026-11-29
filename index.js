const moment = require("moment");

const calculate = require("./calculate.js");
const time = moment().format("YYYY-MM-DD HH:mm:ss");
const result = calculate (20,10);//call
console.log("time:",time);
console.log("result:", result);