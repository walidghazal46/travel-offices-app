const ADMIN_EMAILS = ["walidghazal46@gmail.com"];
const DISABLED_ADMIN_EMAILS = ["walidghazal51@yahoo.com"];

function isAllowedAdminAccount({email, emailVerified, role} = {}) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (DISABLED_ADMIN_EMAILS.includes(normalizedEmail)) return false;
  return (emailVerified === true && ADMIN_EMAILS.includes(normalizedEmail)) ||
    String(role || "").trim().toLowerCase() === "admin";
}

module.exports = {ADMIN_EMAILS, DISABLED_ADMIN_EMAILS, isAllowedAdminAccount};
