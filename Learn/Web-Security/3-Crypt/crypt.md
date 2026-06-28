# Web security --> Hashing algorithm --> Scrypt / Bcrypt

This is where we move away from general-purpose hashing algorithms (like MD5 and SHA-256)
and enter the world of **Key Derivation Functions (KDFs)** explicitly designed for password storage.

As we just established, general-purpose hashes are too fast.
To beat an attacker armed with powerful GPUs or custom hardware (ASICs),
we must deliberately make our hashing function **computationally expensive**.
Both `bcrypt` and `scrypt` do exactly that by introducing an internal adjustable slowdown mechanism,
but they achieve it in different ways.

---

## 🧱 1. Bcrypt: CPU Bound & Adaptive Cost

Released in 1999, **bcrypt** uses a modified version of the Blowfish block cipher.
Its secret weapon is an adaptive **Cost Factor** (or rounds calculation).

- **How it works:**
  The cost factor is exponential ($2^{\text{cost}}$ iterations).
  A cost of `10` runs the internal loop 1,024 times.
  A cost of `11` runs it 2,048 times—instantly doubling the time required to compute the hash.

- **Built-in Salting:**
  You don't have to manage random "salts" manually to protect against Rainbow Tables.
  Bcrypt automatically generates and embeds a unique,
  random 22-character salt directly inside the final output string.

- **The Vulnerability:**
  Bcrypt is purely **CPU-bound**.
  While it slows down a standard server,
  an attacker using a massive rig of parallel GPUs
  or custom ASIC chips can still process thousands of attempts simultaneously
  because bcrypt doesn't require much memory.

---

## 🧠 2. Scrypt: Memory-Hard Defense

Released in 2009,
**scrypt** takes hardware resistance to the next level by being **memory-hard**.

- **How it works:**
  Instead of just making the CPU run loops,
  scrypt forces the system to generate a massive array of pseudo-random data
  and store it entirely in RAM.
  To verify the hash,
  the hardware _must_ access these memory sectors sequentially.

- **Why it defeats GPUs/ASICs:**
  Custom hacking rigs rely on having thousands of tiny processing cores running fast,
  cheap calculations parallelly.
  Because those tiny cores share a very limited pool of memory,
  scrypt starves them of RAM.
  If an attacker tries to brute-force a scrypt hash on a GPU,
  they instantly run out of memory space,
  making large-scale custom hardware attacks incredibly expensive and impractical.

---

## ⚙️ Anatomy of a Bcrypt String

When you hash a password with bcrypt,
it always outputs a strict **60-character string** formatted like this:

---

## Hands-on Lab: Implementing Bcrypt in TypeScript

While Node.js has built-in `scrypt` support inside the native `crypto` module (`crypto.scryptSync`),
`bcrypt` is typically handled via the highly optimized `bcrypt` or `bcryptjs` ecosystem packages.

Let's use the native `scrypt` algorithm right now inside your workspace
to see how a key derivation function looks compared to raw SHA-256.

```typescript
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
```

---

### Update Your Roadmap Progress 🏆

You have successfully mapped out the foundational mechanics of backend hashing.

```md
- [x] Web security --> Hashing algorithm
  - [x] MD5
  - [x] SHA family
  - [x] Scrypt
  - [x] Bcrypt
```

Now that you've got password storage locked down, should we cross the threshold into **Web Security Transport Mechanisms**—specifically examining **HTTPS**, **CORS**, and **SSL/TLS** properties?
