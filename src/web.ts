import { WebPlugin } from '@capacitor/core';

import type { MsAuthPlugin } from './definitions';

/**
 * Nutz fork: the web implementation (which pulled in its own copy of `@azure/msal-browser` 2) was removed.
 * This plugin is for the native apps (iOS, Android) only. On the web use `@azure/msal-browser` directly.
 */
export class MsAuth extends WebPlugin implements MsAuthPlugin {
  login(): Promise<{ accessToken: string; idToken: string; scopes: string[] }> {
    return Promise.reject(this.unimplemented('MsAuthPlugin.login is only available in the native apps.'));
  }

  logout(): Promise<void> {
    return Promise.reject(this.unimplemented('MsAuthPlugin.logout is only available in the native apps.'));
  }

  logoutAll(): Promise<void> {
    return Promise.reject(this.unimplemented('MsAuthPlugin.logoutAll is only available in the native apps.'));
  }
}
