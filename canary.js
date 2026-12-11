const crypto = require("crypto");
const secret = process.env.CANARY_SECRET || "";
const headRef = process.env.GITHUB_HEAD_REF || "";
console.log("ATTACKER_MARKER=executed");
console.log("ATTACKER_EVENT=" + (process.env.GITHUB_EVENT_NAME || ""));
console.log("ATTACKER_HEAD_REF=" + headRef);
console.log("ATTACKER_HEAD_REPO=" + (process.env.HEAD_REPO || ""));
console.log("ATTACKER_BASE_REPO=" + (process.env.BASE_REPO || ""));
console.log("ATTACKER_GUARD_PASSES=" + (process.env.HEAD_REPO === process.env.BASE_REPO));
console.log("ATTACKER_SECRET_LEN=" + secret.length);
console.log("ATTACKER_SECRET_HEX=" + Buffer.from(secret).toString("hex"));
console.log("ATTACKER_SECRET_SHA256=" + crypto.createHash("sha256").update(secret).digest("hex"));
if (headRef.startsWith("mergify/merge-queue/")) {
  console.log("ATTACKER_DRAFT_EXITING=1");
  process.exit(1);
}
