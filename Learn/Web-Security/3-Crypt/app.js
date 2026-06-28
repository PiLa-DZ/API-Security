import crypto from "crypto";

const userPassword = "SuperSecurePassword123!";

// 1. Generate a secure, unique salt for scrypt
const salt = crypto.randomBytes(16).toString("hex");

// 2. Derive a key using scrypt (Parameters: password, salt, keyLength, options)
// We set cost parameters to allocate deliberate CPU and RAM blocks
const keyLengthBytes = 64;
const scryptHash = crypto
  .scryptSync(userPassword, salt, keyLengthBytes, {
    N: 16384, // CPU/memory cost factor (must be a power of 2)
    r: 8, // Block size factor (controls memory layout)
    p: 1, // Parallelization factor
  })
  .toString("hex");

console.log(`================================================================`);
console.log(`🔑 Plaintext Password : ${userPassword}`);
console.log(`🧂 Generated Salt     : ${salt}`);
console.log(`----------------------------------------------------------------`);
console.log(`🧠 Derived Scrypt Key (Memory-Hard):\n   ${scryptHash}`);
console.log(`================================================================`);
/*
================================================================
🔑 Plaintext Password : SuperSecurePassword123!
🧂 Generated Salt     : 8e5acaf908aa399d2e1fb244ef8bd923
----------------------------------------------------------------
🧠 Derived Scrypt Key (Memory-Hard):
   13f461905e2a5bf4833492d25461dd9d239294ce014e4bd9e9f39c190d30c7b0f63d95b5420ba3cf602f4cda12fc4155ae57beda20cc99f27338c6d9f2a276c7
================================================================
*/
