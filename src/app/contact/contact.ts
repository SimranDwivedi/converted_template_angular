import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Nav } from '../nav/nav';
import { Router } from '@angular/router';
import { Concactform } from '../concactform/concactform';
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Nav ,Concactform],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  parentMessage ="Contact us form"
}
