class TokenService {
  getAccessToken(): string | null {
    return localStorage.getItem('access_token');
  }

  setAccessToken(token: string): void {
    localStorage.setItem('access_token', token);
  }

  getPkceCodeVerifier(): string | null {
    return localStorage.getItem('pkce_code_verifier');
  }

  setPkceCodeVerifier(token: string): void {
    localStorage.setItem('pkce_code_verifier', token);
  }

  clearToken(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('pkce_code_verifier');
  }
}

export default new TokenService();
