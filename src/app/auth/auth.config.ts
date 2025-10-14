import { PassedInitialConfig } from 'angular-auth-oidc-client';


const cognitoHostedDomain = 'https://us-east-1yvzkojdqm.auth.us-east-1.amazoncognito.com';


export const authConfig: PassedInitialConfig = {
  config: {
    authority: 'https://cognito-idp.us-east-1.amazonaws.com/us-east-1_yVZKOjDQM',
    redirectUrl: 'http://localhost:4200',
    clientId: '6olomj4srof9fkgkk95mjrnikq',
    scope: 'email openid phone',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
    silentRenewUrl: window.location.origin + '/silent-renew.html',
    renewTimeBeforeTokenExpiresInSeconds: 10,


    postLogoutRedirectUri: 'http://localhost:4200',




    authWellknownEndpoints: {
      endSessionEndpoint: `${cognitoHostedDomain}/logout`,
    },

    // 👇 Y pasamos los parámetros que Cognito requiere para sign-out
    customParamsEndSessionRequest: {
      client_id: '6olomj4srof9fkgkk95mjrnikq',
      logout_uri: 'http://localhost:4200',
    }
  }
}
