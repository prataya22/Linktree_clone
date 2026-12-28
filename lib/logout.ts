export async function logoutProfile(handle: string): Promise<string> {
  let response: Response;
  try {
    response = await fetch("/api/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ handle }),
    });
  } catch {
    throw new Error("Unable to reach the server. Please try again.");
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error("Unable to log out. Please try again.");
  }

  const message =
    body !== null &&
    typeof body === "object" &&
    "message" in body &&
    typeof body.message === "string"
      ? body.message
      : "";

  if (!response.ok) {
    throw new Error(message || "Unable to log out. Please try again.");
  }

  return message || "You have been logged out.";
}
