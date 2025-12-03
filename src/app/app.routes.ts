import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { inject } from '@angular/core';
import { AuthService } from './auth/auth.service';

import { Azubi } from './features/azubi/azubi';
import { Ausbilder } from './features/ausbilder/ausbilder';
import { Abteilung } from './features/abteilung/abteilung';
import { Zwischen } from './bogens/zwischen/zwischen';

function authGuard(role: string) {
  return () => {
    const auth = inject(AuthService);

    if (!auth.isLoggedIn()) {
      return false;
    }

    return auth.getRole() === role;
  };
}

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },

  {
    path: 'azubi',
    component: Azubi,
    canMatch: [authGuard('azubi')]
  },
  {
    path: 'ausbilder',
    component: Ausbilder,
    canMatch: [authGuard('ausbilder')]
  },
  {
    path: 'leiter',
    component: Abteilung,
    canMatch: [authGuard('abteilungsleiter')]
  },
  { path: 'zwischen', component: Zwischen }, // ⬅️ Diese Route ist für die Navigation notwendig

  { path: '**', redirectTo: '' }
];