export const authConfig = {
  clientId: '2ccc8ffd-89e6-4ca5-b35f-e52d769e37b7', // 'YOUR_CLIENT_ID',
  redirectUri: 'http://localhost:5173/callback',
  authorizationEndpoint:
    'https://auth.pingone.sg/fb9815e4-f7fc-4c73-8325-6a99710e6407/as/authorize',
  tokenEndpoint: 'https://auth.pingone.sg/fb9815e4-f7fc-4c73-8325-6a99710e6407/as/token',
  userInfoEndpoint: 'https://auth.pingone.sg/fb9815e4-f7fc-4c73-8325-6a99710e6407/as/userinfo',
  scope: 'openid profile email',
};
