import { Routes } from '@angular/router';
import { Home } from './Shop/home/home';
import { Service } from './Shop/service/service';
import { Login } from './Authentf/login/login';
import { Inscrire } from './Authentf/inscrire/inscrire';
import { Utilusateurs } from './Shop/utilusateurs/utilusateurs';
import { Police } from './Shop/police/police';
import { PoliceDetail } from './Shop/police-detail/police-detail';
import { Etudiants } from './Shop/etudiants/etudiants';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'service', component: Service },
  { path: 'user', component: Utilusateurs },
  { path: 'login', component: Login },
  { path: 'inscrire', component: Inscrire },
  { path: 'police', component: Police },
  { path: 'police-detail/:id', component: PoliceDetail },
  { path: 'etudiant', component: Etudiants },
  { path: '**', component: Home },
];
