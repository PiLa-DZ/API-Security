# 🛡️ Web Security Checklist for Backend Engineers

## 🌐 HTTPS & SSL/TLS

- [ ] **Cryptographic Foundations**
- Learn the functional difference between **Asymmetric Encryption** (used for handshakes) and **Symmetric Encryption** (used for data transfer).
- Understand the roles of a **Public Key**, **Private Key**, and a **Certificate Authority (CA)**.

- [ ] **Infrastructure Execution**
- Implement local development HTTPS using tools like `mkcert`.
- Master **SSL Termination** by deploying a Reverse Proxy (Nginx, Caddy, or a Cloud Load Balancer) in front of an unencrypted backend app.
- Learn how to configure **Let's Encrypt** and automated `certbot` renewals for production domains.
- Understand **HSTS** (`Strict-Transport-Security`) and why it forces browsers to drop unencrypted `http://` connections entirely.

## 🛑 OWASP Top 10 Backend Protection

- [ ] **Injection Defenses**
- Learn how **SQL Injection (SQLi)** and NoSQL Injection occur through direct string interpolation.
- Implement standard mitigation using **Parameterized Queries**, input sanitization, and database ORMs.

- [ ] **Broken Authentication & Session Hygiene**
- Master secure cookie parameters: `HttpOnly`, `Secure`, and `SameSite` (`Strict` / `Lax`).
- Implement robust JWT/Session workflows including secure token storage, short expiration windows, and explicit revocation/blacklist techniques.

- [ ] **Data Boundaries & Validation**
- Protect your system endpoints from **Insecure Deserialization** or malicious payload structural injection by strictly validating all incoming runtime objects using schema validators like **Zod**.

## 🔓 CORS (Cross-Origin Resource Sharing)

- [ ] **Core Header Protocols**
- Master configuring explicit headers: `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`.
- Understand the critical risks of configuring `Access-Control-Allow-Origin: *` in real-world authenticated contexts.

- [ ] **Preflight Lifecycle**
- Learn why browsers trigger automated `OPTIONS` requests before structural payloads (`POST`, `PUT`, `DELETE`).
- Implement custom backend handling or middleware to gracefully process and return `204 No Content` for preflight endpoints.

- [ ] **Credential Authorization**
- Configure `Access-Control-Allow-Credentials: true` safely alongside localized origin arrays to exchange secure cookies and authorization headers across domains.

## 📝 Content Security Policy (CSP)

- [ ] **Backend Delivery Schemes**
- Learn how to inject and pass down strict `Content-Security-Policy` directives using application response headers.

- [ ] **XSS Mitigation**
- Understand how to configure script, style, and image boundary definitions (`script-src`, `style-src`, `default-src 'self'`).
- Implement **Dynamic Nonces** (cryptographic numbers used once) inside your backend context to authorize safe, server-rendered inline script runs while blocking unauthorized script injections.

## 🖥️ Server Hardening & Security

- [ ] **Process Protection**
- Configure service containers or Linux user environments to execute your backend process as a restricted system user rather than the high-risk administrative `root` user.

- [ ] **Secret Hygiene**
- Isolate application private keys, JWT salts, and database strings completely using environment variables, ensuring no production credentials are tracking inside Git records.

- [ ] **Rate Limiting & Traffic Management**
- Implement rate-limiting middleware to protect sensitive endpoints (like authentication, registration, or password reset routes) from brute-force scripts and layer-7 Denial of Service (DoS) conditions.

---
