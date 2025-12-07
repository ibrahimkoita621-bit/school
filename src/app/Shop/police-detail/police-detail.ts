import { Component, OnInit } from '@angular/core';
import { POlice, PoliceService } from '../../database/services/police-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-police-detail',
  imports: [CommonModule],
  templateUrl: './police-detail.html',
  styleUrl: './police-detail.scss',
})
export class PoliceDetail implements OnInit {
  police?: POlice;

  constructor(
    private router: Router,
    private routeAcv: ActivatedRoute,
    private pls: PoliceService
  ) {}

  ngOnInit(): void {
    const idstr = this.routeAcv.snapshot.paramMap.get('id');
    if (!idstr) {
      this.router.navigate(['/police']);
    }

    const id = Number(idstr);
    if (isNaN(id)) {
      this.router.navigate(['/police']);
    }

    this.police = this.pls.getPoliceById(id);
    if (!this.police) {
      this.router.navigate(['/police']);
    }
    //
  }
}
