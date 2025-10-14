import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AuthModule, LoginResponse, OidcSecurityService} from 'angular-auth-oidc-client';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aws-cognito-passwordless-hosted-ui');
  private readonly oidcSecurityService = inject(OidcSecurityService);

  configuration$ = this.oidcSecurityService.getConfiguration();
  isAuthenticated = false;

  userData$ = this.oidcSecurityService.userData$;

  constructor() {
    this.oidcSecurityService
      .checkAuth()
      .subscribe((loginResponse: LoginResponse) => {
        const { isAuthenticated, userData, accessToken, idToken, configId } =
          loginResponse;
          this.isAuthenticated = isAuthenticated;
        /*...*/
      });
  }

  login(){
    this.oidcSecurityService.authorize();
  }

  logout() {
      this.oidcSecurityService
        .logoff()
        .subscribe((result) => console.log(result));
  }
}
