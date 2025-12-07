import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscrire',
  imports: [CommonModule,FormsModule],
  templateUrl: './inscrire.html',
  styleUrl: './inscrire.scss'
})
export class Inscrire {

  nom = ''
  message = ''
  direBonjour(){
    this.message = 'welcome '  +  this.nom
  }

}


