export type CodeErreur = "motdepasse" | "existant" | "adresse" | "confirme" | "pause" | "court" | "echec";

type ErreurAuth = { code?: string; message?: string; status?: number; name?: string };

export function classerErreur(error: ErreurAuth): CodeErreur {
  const code = error.code || "";
  const message = (error.message || "").toLowerCase();
  if (
    error.name === "AuthRetryableFetchError" ||
    error.status === 0 ||
    error.status === 429 ||
    code === "over_request_rate_limit" ||
    /fetch failed|failed to fetch|network/.test(message)
  ) {
    return "pause";
  }
  if (code === "email_address_invalid" || (message.includes("email address") && message.includes("invalid"))) {
    return "adresse";
  }
  if (
    code === "user_already_exists" ||
    message.includes("already registered") ||
    message.includes("already been registered")
  ) {
    return "existant";
  }
  if (code === "weak_password" || (message.includes("password") && message.includes("at least"))) {
    return "court";
  }
  if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
    return "confirme";
  }
  if (code === "invalid_credentials" || message.includes("invalid login")) {
    return "motdepasse";
  }
  if ((error.status || 0) >= 500) return "pause";
  return "echec";
}
