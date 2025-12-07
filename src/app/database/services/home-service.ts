import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  sub(a: number, b: number){
    return a - b
  }
}
