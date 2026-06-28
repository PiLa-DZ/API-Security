# API security best practices

- Authentication
  - [ ] Avoid `Basic Authentication`, use standard `JWT`
  - [ ] Do not reinvent the wheel in authentication mechanisms
  - [ ] Use `Max Rety` and jail features in login
  - [ ] Use encryption on all sensitive data

- JSON Web Tokens `JWT`
  - [ ] Use good JWT Secret to make brute-force attacks difficult
  - [ ] Do not extract the algorithm from the header, use backend
  - [ ] Make token expiration (`TTL`,`RTTL`) as short as possible
  - [ ] Avoid storing sensitive data in `JWT` payload
  - [ ] Keep the payload small to reduce the size of the `JWT`

- Access Control
  - [ ] Limit request (throtting) to avoid `DDoS` / brute force
  - [ ] Use `HTTPS` on server side and secure ciphers
  - [ ] Use `HSTS` header with `SSL` to avoid `SSL` strip attacks
  - [ ] Turn off directory listing
  - [ ] Private APIs should only be accessible from safe-listed IPs

- OAuth
  - [ ] Always validate redirect_uri on server-side
  - [ ] Avoid response_type=token and try to exchange for code
  - [ ] Use state parameter to prevent `CSRF` attacks
  - [ ] Have default scope, and validate scope for each application

- Input
  - [ ] Limit request (throtting) to avoid `DDoS` / brute force
  - [ ] Use `HTTPS` on server side and secure ciphers
  - [ ] Use `HSTS` header with `SSL` to avoid `SSL` strip attacks
  - [ ] Turn off directory listing
  - [ ] Private APIs should only be accessible from safe-listed IPs

- Processing
  - [ ] Check if all endpoints are protected behind authentication to avoid broken authentication process
  - [ ] Avoid user's personal ID in resource URLs (user/252/orders)
  - [ ] Prefer using `UUID` over auto-increment IDs
  - [ ] Disable entity parsing if parsing `XML` to avoid `XXE` attacks
  - [ ] Disable entity expansion if using `XML`, `YAML`, or similar
  - [ ] Use a `CDN` for file uploads
  - [ ] Avoid `HTTP` blocking when handling large amounts of data
  - [ ] Make sure debug mode is off in production
  - [ ] Use not-executable stacks when available

- Output
  - [ ] Send X-Content-Type-Options: nosniff header
  - [ ] Send X-Frame-Options: deny header
  - [ ] Send Content-Security-Policy: default-src 'none' header
  - [ ] Remove fingerprinting headers (x-powered-by)
  - [ ] Force content-type for you response
  - [ ] Avoid returning sensitive date (credentials, tokens, etc)
  - [ ] Return proper response codes as per the operation

- CI/CD
  - [ ] Audit you design and implementation with unit/integration tests
  - [ ] Use a code review process and disregard self-approval
  - [ ] Continuously run security analysis on you code
  - [ ] Check you dependencies for known vulnerabilities
  - [ ] Design a rollback solution for deployments

- Monitoring
  - [ ] Use centralized logins for all services and components
  - [ ] Use agents to monitor all requests, respoises, and errors
  - [ ] Use alerts for SMS, Slack, Email, Kibana, CludWatch, etc
  - [ ] Ensure you aren't logging any sensitive data
  - [ ] Use an IDS and/or IPS system to monitor everything
