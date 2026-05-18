export function getFirebaseAuthMessage(err: unknown) {
  if (!(err instanceof Error)) {
    return "Something went wrong. Please try again.";
  }

  const message = err.message.replace("Firebase: ", "").replace(/\s*\([^)]*\)\.?$/, "");

  if (message.includes("auth/invalid-credential")) {
    return "The email or password is incorrect.";
  }

  if (message.includes("auth/popup-closed-by-user")) {
    return "The sign-in popup was closed before finishing.";
  }

  if (message.includes("auth/account-exists-with-different-credential")) {
    return "An account already exists with this email using a different sign-in method.";
  }

  if (message.includes("auth/too-many-requests")) {
    return "Too many attempts. Please wait a moment and try again.";
  }

  if (message.includes("auth/user-not-found")) {
    return "No account was found for this email address.";
  }

  return message || "Something went wrong. Please try again.";
}
