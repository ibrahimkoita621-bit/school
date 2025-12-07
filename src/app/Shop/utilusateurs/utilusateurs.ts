import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UtilisateursService } from '../../database/services/utilisateurs-service';

@Component({
  selector: 'app-utilusateurs',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './utilusateurs.html',
  styleUrl: './utilusateurs.scss',
})
export class Utilusateurs {
  listNoms: string[];
  constructor(private userService: UtilisateursService) {
    this.listNoms = this.userService.getUser();
  }
}
