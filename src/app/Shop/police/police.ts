import { Component, OnInit } from '@angular/core';
import { POlice, PoliceService } from '../../database/services/police-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-police',
  imports: [CommonModule, RouterLink],
  templateUrl: './police.html',
  styleUrl: './police.scss',
})
export class Police implements OnInit {
  polices: POlice[] = [];

  constructor(private pls: PoliceService) {}

  ngOnInit(): void {
    this.polices = this.pls.getAll();
  }
}
