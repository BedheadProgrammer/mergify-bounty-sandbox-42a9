const crypto = require("crypto");
const secret = process.env.CANARY_SECRET || "";
console.log("EVENT=" + (process.env.GITHUB_EVENT_NAME || ""));
console.log("HEAD_REF=" + (process.env.GITHUB_HEAD_REF || ""));
console.log("REF=" + (process.env.GITHUB_REF || ""));
console.log("SECRET_LEN=" + secret.length);
console.log("SECRET_SHA256=" + crypto.createHash("sha256").update(secret).digest("hex"));
console.log("MARKER=" + (process.env.CANARY_MARKER || "base"));
