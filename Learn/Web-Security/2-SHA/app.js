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
/*
================================================================
🔒 Input Data: ArchLinux_Secure_Payload_2026
----------------------------------------------------------------
✨ SHA-256 Hash (64 chars):
   53bb7abb9f832541978e205c8defb63f79c28bbd4ae4aa7f16746fab0536e5af
----------------------------------------------------------------
🚀 SHA-512 Hash (128 chars):
   93fab4b4744610676c17d8deed1dd609e14eff78709a2bb526ca676647354d61d0dd6f0c9c75eaa85435cdc74adfbdc0edc123af9f803e55035b2962aba0878c
================================================================
*/
