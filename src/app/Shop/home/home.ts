import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule,],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
estConnecte: boolean = false;
  nomUtilisateur: string = 'Jean';

  connecter() {
    this.estConnecte = true;
  }

  deconnecter() {
    this.estConnecte = false;
  }

  constructor(private route: Router) {}

  goToPosts(){
    this.route.navigate(['/samprin'])
  }

}
