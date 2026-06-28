# Web security --> Hashing algorithm --> MD5

- encryption -------------------> two-way street
- cryptographic hash function --> one-way street

> [!WARNING]
> You must never use MD5 for security or user password hashing
> MD5 generates a 128-bit hash and can be broken in seconds on standard hardware

---

## What is a Hashing Algorithm?

Unlike **encryption**, which is a two-way street
(you encrypt data with a key and decrypt it back later),
a **cryptographic hash function** is a strict **one-way street**.
It takes an input of any size (a single string, a workout image, or an entire binary)
and squashes it into a fixed-length string of characters (a digital fingerprint).

A perfect cryptographic hash should be:

1. **Deterministic:** The exact same input will _always_ yield the exact same hash output.
2. **Fast:** It computes the hash string quickly.
3. **Pre-image resistant:**
   Given a hash, it should be mathematically impossible
   to reverse-engineer it to find the original input string.
4. **Collision-resistant:**
   No two different inputs should ever produce the exact same output hash.

---

## Enter MD5 (Message-Digest Algorithm 5)

MD5 was designed by Ronald Rivest in 1991.
It takes an input and produces a **128-bit hash value**,
typically rendered in text as a **32-digit hexadecimal number**.

Let's look at how text passes through it:

| Input String                                                              | MD5 Hash Output (Fixed 32 Hex Characters) |
| ------------------------------------------------------------------------- | ----------------------------------------- |
| `Biceps`                                                                  | `5c3453a25cb8f9d343469baed1435252`        |
| `biceps`                                                                  | `d7bc418be1df9d8b7b250ad18d096c44`        |
| `A completely massive sentence string representing an entire log file...` | `378129dfce47bb5b53e800a7b4588e7f`        |

> 💡 **Notice the "Avalanche Effect":**
> Changing just the capital `B`
> to a lowercase `b`
> in `biceps` results in a completely unrecognizable,
> radically different hash output.

---

## 🛑 The Heavy Warning: MD5 is Broken

While MD5 is historically famous,
**you must never use MD5 for security or user password hashing.**

Why? Because MD5 fails completely at **Collision Resistance**.

Over the years, researchers found massive cryptographic vulnerabilities in MD5.
Today, it is so computationally broken that a modern laptop
can generate a **hash collision**
(finding two entirely different inputs that produce the exact same MD5 output string)
in a matter of seconds.

If you hash user passwords with MD5,
attackers don't even need to crack your raw password;
they can use pre-computed tables called **Rainbow Tables**
to look up your hash instantly
and find a valid collision phrase to bypass your auth entirely.

### Then what is MD5 used for today?

Since it is incredibly fast but cryptographically broken,
MD5 is strictly used today for **Checksum integrity verification**
(making sure a large file didn't get corrupted while downloading over a shaky network protocol)
rather than security.

---

## Hands-on Lab: Computing MD5 in Node.js

Let's create a quick script to generate an MD5 hash
using Node's built-in `crypto` module
so you can see how it operates under the hood.

Create a temporary script file `src/hash.ts`:

```typescript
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
```
