// Generate a random code_verifier
export function generateCodeVerifier(length = 128) {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  let verifier = '';
  const randomValues = new Uint8Array(length);
  window.crypto.getRandomValues(randomValues);
  for (let i = 0; i < length; i++) {
    verifier += charset[randomValues[i] % charset.length];
  }
  return verifier;
}

// Convert string to Uint8Array
function stringToUint8Array(str:string) {
  return new TextEncoder().encode(str);
}

// Base64-url encode
function base64UrlEncode(arrayBuffer:[]) {
  return btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

// Generate code_challenge from code_verifier using SHA-256
export async function generateCodeChallenge(codeVerifier:string) {
  const data = stringToUint8Array(codeVerifier);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return base64UrlEncode(digest);
}
