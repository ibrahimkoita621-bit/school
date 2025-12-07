import { Injectable } from '@angular/core';
import { datta } from '../police-data';

export interface POlice {
  id: number;
  nom: string;
  prenom: string;
  matricule: string;
  grade: string;
}

@Injectable({
  providedIn: 'root',
})
export class PoliceService {
  private policeSvc: POlice[] = datta.Police;

  getAll(): POlice[] {
    return this.policeSvc;
  }

  getPoliceById(id: number): POlice | undefined {
    return this.policeSvc.find((pl) => pl.id === id);
  }
}
