import { authConfig } from './authConfig';
import { generateCodeChallenge, generateCodeVerifier } from '@core/utils/pkceUtils';
import TokenService from './tokenService';

interface TokenResponse {
  access_token: string;
  [key: string]: any;
}

interface UserInfo {
  given_name: string;
  family_name: string;
  email: string;
  [key: string]: any;
}

class AuthService {
  private codeVerifier: string;

  constructor() {
    this.codeVerifier = generateCodeVerifier();
  }

  async redirectToLogin(): Promise<void> {
    const codeChallenge = await generateCodeChallenge(this.codeVerifier);
    TokenService.setPkceCodeVerifier(this.codeVerifier);

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: authConfig.clientId,
      redirect_uri: authConfig.redirectUri,
      scope: authConfig.scope,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    });

    window.location.href = `${authConfig.authorizationEndpoint}?${params.toString()}`;
  }

  async handleCallback(code: string): Promise<void> {
    const codeVerifier = TokenService.getPkceCodeVerifier();

    const claims = {
      id_token: {
        email: { essential: true },
        given_name: { essential: true },
        family_name: { essential: true },
        address: { essential: true },
      },
      userinfo: {
        email: { essential: true },
        given_name: { essential: true },
        family_name: { essential: true },
        address: { essential: true },
      },
    };

    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: authConfig.redirectUri,
      client_id: authConfig.clientId,
      code_verifier: codeVerifier,
      claims: JSON.stringify(claims),
    });

    const response = await fetch(authConfig.tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    const tokens: TokenResponse = await response.json();
    TokenService.setAccessToken(tokens.access_token);
  }

  async userInfo(): Promise<Pick<UserInfo, 'given_name' | 'family_name' | 'email'>> {
    const response = await fetch(authConfig.userInfoEndpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Bearer ${TokenService.getAccessToken()}`,
      },
    });

    const user: UserInfo = await response.json();
    return {
      given_name: user.given_name,
      family_name: user.family_name,
      email: user.email,
    };
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('pkce_code_verifier');
  }

  isAuthenticated(): boolean {
    return !!TokenService.getAccessToken();
  }
}

export default new AuthService();
