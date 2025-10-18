import { PassedInitialConfig } from 'angular-auth-oidc-client';
import { envConfig } from './env-config';


export const authConfig: PassedInitialConfig = {
  config: {
    authority: envConfig.authority,
    redirectUrl: envConfig.redirectUrl,
    clientId: envConfig.clientId,
    scope: 'email openid phone',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
    silentRenewUrl: window.location.origin + '/silent-renew.html',
    renewTimeBeforeTokenExpiresInSeconds: 10,
    postLogoutRedirectUri: envConfig.redirectUrl,
    authWellknownEndpoints: {
      endSessionEndpoint: `${envConfig.cognitoHostedDomain}/logout`,
    },

    customParamsEndSessionRequest: {
      client_id: envConfig.clientId,
      logout_uri: envConfig.redirectUrl,
    }
  }
}
