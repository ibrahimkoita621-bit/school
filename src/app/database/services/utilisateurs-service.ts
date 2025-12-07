import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UtilisateursService {
  
  getUser(){
   return ["alice","bob","charlie"]
  }
}
