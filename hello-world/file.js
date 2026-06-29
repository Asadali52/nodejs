const fs = require("fs");


// sync......
// fs.writeFileSync('./test.txt', "Hello world sync");


// Async.....
// fs.writeFile("./test.txt", "Hello world async", (err) => { });


// sync
// const result = fs.readFileSync("./contacts.txt", "utf-8");
// console.log(result);


// Async
// fs.readFile("./contacts.txt", "utf-8", (err, result) => {
//     if (err) {
//         console.log("Error:", err);
//     } else {
//         console.log(result);
//     }
// })


// fs.appendFileSync("./test.txt", `${Date.now() }Hey There\n`);


// fs.cpSync("./test.txt", "./copy.txt"); // for copy a file
// fs.unlinkSync("./copy.txt"); // for delete the file


// for create directory 
// fs.mkdirSync("my-docs")