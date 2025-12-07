import { CommonModule } from '@angular/common';
import { Component, } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-service',
  imports: [FormsModule,CommonModule],
  templateUrl: './service.html',
  styleUrl: './service.scss'
})
export class Service {
  
  constructor(private route: Router){}

  goToUser(){
    this.route.navigate(['/utilusateurs'])
  }

}
