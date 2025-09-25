// src/utils/utils.ts

export async function getMyUserToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
}
