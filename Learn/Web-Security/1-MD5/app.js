import crypto from "crypto";

const textToHash = "ArchLinux_Backend_Data";

// 1. Create an MD5 hash instance container
const md5Hash = crypto.createHash("md5").update(textToHash).digest("hex");

console.log(`=========================================`);
const plainText = `Original Data : ${textToHash}`;
console.log(plainText);
const hashOutput = `MD5 Hash      : ${md5Hash}`;
console.log(hashOutput);
console.log(`Length        : ${md5Hash.length} hexadecimal characters`);
console.log(`=========================================`);

/*
=========================================
Original Data : ArchLinux_Backend_Data
MD5 Hash      : d7212fc3781d866abc44c63dc53a382b
Length        : 32 hexadecimal characters
=========================================
*/
