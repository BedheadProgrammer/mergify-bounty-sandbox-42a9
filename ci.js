const headRef = process.env.GITHUB_HEAD_REF || "";
const headRepo = process.env.HEAD_REPO || "";
const baseRepo = process.env.BASE_REPO || "";
console.log("CI_HEAD_REF=" + headRef);
console.log("CI_HEAD_REPO=" + headRepo);
console.log("CI_BASE_REPO=" + baseRepo);
console.log("CI_GUARD_PASSES=" + (headRepo === baseRepo));
console.log("CI_SECRET_LEN=" + (process.env.CANARY_SECRET || "").length);
if (headRef.startsWith("mergify/merge-queue/")) {
  console.log("CI_DRAFT_EXITING=1");
  process.exit(1);
}
