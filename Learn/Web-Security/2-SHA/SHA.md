# Web security --> Hashing algorithm --> SHA family

> [!WARNING]
> SHA-256 is Still Wrong for Passwords

While MD5 generates a 128-bit hash and can be broken in seconds on standard hardware,
the **SHA (Secure Hash Algorithm)** family was built by the NSA and NIST
to scale up bit length and completely redefine cryptographic security.

---

## The SHA Family Tree Breakdown

The "SHA Family" isn't just one algorithm;
it's an evolutionary tree divided into distinct generations:

| Generation | Hash Bit Lengths            | Status                   | Security      |
| ---------- | --------------------------- | ------------------------ | ------------- |
| **SHA-1**  | 160 bits                    | 🛑 **Deprecated**        | Broken        |
| **SHA-2**  | 224, **256**, 384, 512 bits | 🛡️ **Industry Standard** | Highly Secure |
| **SHA-3**  | 224, 256, 384, 512 bits     | 💎 **Next-Gen Standard** | Ultra Secure  |

---

## SHA-256 vs MD5: The Visual Difference

To see why SHA-256 is exponentially more secure than MD5,
look at how the bit-length translates to text space:

- **MD5 Hash (128-bit):** `5c3453a25cb8f9d343469baed1435252` (32 hex characters)
- **SHA-256 Hash (256-bit):** `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` (64 hex characters)

Because SHA-256 outputs a 256-bit value,
the total number of possible combinations is $2^{256}$.
This number is so astronomically large
that there aren't even that many atoms in the observable universe.
Finding a random collision is mathematically unfeasible with current computing technology.

---

## Hands-on Lab: Computing SHA-256 in Node.js

Let's modify our hashing suite to implement secure SHA-256 hashing.

```typescript
import crypto from "crypto";

const dataToSecure = "ArchLinux_Secure_Payload_2026";

// 1. Compute standard SHA-256
const sha256Hash = crypto
  .createHash("sha256")
  .update(dataToSecure)
  .digest("hex");

// 2. Compute heavy SHA-512 for comparison
const sha512Hash = crypto
  .createHash("sha512")
  .update(dataToSecure)
  .digest("hex");

console.log(`================================================================`);
console.log(`🔒 Input Data: ${dataToSecure}`);
console.log(`----------------------------------------------------------------`);
console.log(`✨ SHA-256 Hash (64 chars):\n   ${sha256Hash}`);
console.log(`----------------------------------------------------------------`);
console.log(`🚀 SHA-512 Hash (128 chars):\n   ${sha512Hash}`);
console.log(`================================================================`);
```

---

## ⚠️ The "Gotcha": Why SHA-256 is Still Wrong for Passwords

Even though SHA-256 is incredibly secure for file signatures and integrity checks,
**you still should not use raw SHA-256 to store user passwords in a database.**

Why? Because SHA-256 is designed to be **extremely fast**.
A powerful modern GPU rig can compute billions of SHA-256 hashes per second.
If an attacker leaks your database,
they can brute-force a raw SHA-256 password hash using hardware acceleration in no time.
