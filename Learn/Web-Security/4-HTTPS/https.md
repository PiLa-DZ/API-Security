Let's open up the hood on **HTTPS**.

# Web security --> HTTPS (Hypertext Transfer Protocol Secure)

**HTTPS is just standard HTTP running inside an encrypted tunnel.**
That tunnel is built using a protocol called **TLS (Transport Layer Security)**.

---

## The 3 Pillars of HTTPS

When a client communicates with your backend over HTTPS,
TLS guarantees three critical protections:

1. **Confidentiality (Encryption):**
   Prevents eavesdropping.
   If an attacker intercepts the data packets while they flow through public Wi-Fi or routers,
   all they see is scrambled, unreadable binary garbage.

2. **Integrity (Hashing):**
   Prevents tampering (Man-in-the-Middle attacks).
   If an attacker tries to alter a payload mid-flight
   (e.g., changing a transaction amount),
   the receiver will instantly detect that the cryptographic
   hash doesn't match and drop the connection.

3. **Authenticity (Certificates):**
   Prevents impersonation.
   It proves to the client that your backend server
   really is `api.yourdomain.com` and not a malicious clone.

---

## How the TLS Handshake Works (The Backend View)

Before a client can send a single HTTP request
(like a `POST /api/v1/auth/signup`),
the client and your server must perform a **TLS Handshake**.
Here is how it flows:

```
  Client                                     Server (Your Backend)
    │                                              │
    ├─────────────── 1. ClientHello ──────────────>│ (Supported TLS versions & Ciphers)
    │                                              │
    <─────────────── 2. ServerHello ───────────────┤ (Chosen Cipher + SSL Certificate)
    │                                              │
    │ 3. Verifies Certificate with CA              │
    │ 4. Generates a "Pre-Master Secret"           │
    │                                              │
    ├────────── 5. Sends Pre-Master Secret ───────>│ (Encrypted with Server's Public Key)
    │                                              │
    │                                              │ 6. Decrypts Secret using Private Key
    │                                              │ 7. Both derive a "Symmetric Session Key"
    │                                              │
    <═══ 8. Safe & Encrypted HTTP Traffic Flows ═══> (Using that shared Symmetric Key)

```

> 💡 **Notice the shift:**
> The handshake uses **Asymmetric Encryption** (Public/Private keys)
> because it's secure for exchanging secrets.
> But once the secret is safely shared,
> it shifts to **Symmetric Encryption** (a single shared key)
> because it is exponentially faster
> and less CPU-intensive for streaming data payloads.

---

## The Architecture Choice: Where do you handle HTTPS?

As a Node.js developer,
you have two ways to implement HTTPS,
and choosing the right one radically changes your production deployment:

### Option A: Direct Application Termination (Good for local dev)

You make your Node.js/Express application directly
read your SSL certificate files and boot up an HTTPS server instance.

```typescript
import https from "https";
import fs from "fs";
import express from "express";

const app = express();

const options = {
  key: fs.readFileSync("server.key"), // Private Key (Keep safe on server!)
  cert: fs.readFileSync("server.cert"), // Public Certificate
};

// Node.js is now responsible for handling the intensive TLS encryption math
https.createServer(options, app).listen(443, () => {
  console.log("🔒 HTTPS Server listening directly on port 443");
});
```

### Option B: SSL Termination via Reverse Proxy (Production Standard)

In production, running the crypto math directly inside your single-threaded
Node.js process is a massive performance bottleneck.
Instead, you use **SSL Termination**.

You place a high-performance **Reverse Proxy**
(like Nginx, Caddy, or a Cloud Load Balancer) in front of your app.
The proxy faces the public internet, handles the heavy TLS handshake,
decrypts the traffic, and forwards a clean, standard HTTP request
to your local Node.js process running internally on a closed port (like `3000`).

---

## Let's Set Up Local HTTPS 🚀

To truly see how certificates and HTTPS interlock,
let's configure your local development environment to support it
using **`mkcert`** (a tool that generates locally-trusted development certificates).

### 1. Install `mkcert` on Arch Linux

Open your terminal and run:

```bash
sudo pacman -S mkcert nss

```

_(The `nss` package ensures that browsers like Firefox/Chrome recognize the local certificates)._

### 2. Initialize your Local Certificate Authority

```bash
mkcert -install

```

### 3. Generate Certificates for Localhost

Navigate to your project directory and run:

```bash
mkdir -p certs && cd certs
mkcert localhost

```

This will spit out two files inside a `certs/` directory:

- `localhost.pem` (The Public Certificate)
- `localhost-key.pem` (The Private Key)
