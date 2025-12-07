import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IEtudiant } from '../../../model/etudiant-model';
import { EtudiantService } from '../../database/services/etudiant-service';

@Component({
  selector: 'app-etudiants',
  imports: [FormsModule, CommonModule],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.scss'
})
export class Etudiants implements OnInit{
 
etudiants: IEtudiant[] = []
searchKeyWord: string = ""

constructor(private es: EtudiantService){}

ngOnInit(): void {
    this.etudiants = this.es.getAll()
}

rechercher(){
  this.etudiants = this.es.search(this.searchKeyWord)
}

trier(){
  this.etudiants = this.es.sortByNoteDesc()
}

afficherMoyenne(){
  console.log("moyenne générale = ", this.es.moyenne());
  
}
}
