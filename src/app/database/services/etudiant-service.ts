import { Injectable } from '@angular/core';
import { IEtudiant } from '../../../model/etudiant-model';

@Injectable({
  providedIn: 'root',
})
export class EtudiantService {
  
  private etudiants: IEtudiant[] = [
    {id: 1, nom: "Ali", note: 12},
    {id: 2, nom: "Moussa", note: 15},
    {id: 3, nom: "Aminata", note: 8},
  ];

  getAll(){
    return this.etudiants
  }

  add(etudiant: IEtudiant){
    this.etudiants.push(etudiant)
  }

  update(id: number, data: Partial<IEtudiant>){
    const index = this.etudiants.findIndex(e => e.id === id)
    if(index !== -1){
      this.etudiants[index] = {...this.etudiants[index], ...data}
    }
  }

  delete(id: number){
    this.etudiants = this.etudiants.filter(e => e.id !== id)
  }

  search(keyword: string){
    return this.etudiants.filter(e => e.nom.toLowerCase().includes(keyword.toLowerCase()))
  }

  moyenne(){
    return this.etudiants.reduce((total, e) => total + e.note, 0)
  }

  sortByNoteDesc(){
    return [...this.etudiants].sort((a, b) => b.note - a.note)
  }
}
