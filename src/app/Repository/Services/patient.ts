import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Patient {
   emailPattern: RegExp =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  constructor() { }
}
