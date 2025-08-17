import { Component, Input, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Nav } from '../nav/nav';
import { Router } from '@angular/router';
import { ContactusModel } from '../Repository/Model/contactus-model';
import { Patient } from '../Repository/Services/patient';

@Component({
  selector: 'app-concactform',
  imports: [CommonModule, ReactiveFormsModule, Nav],
  templateUrl: './concactform.html',
  styleUrl: './concactform.css',
})
export class Concactform implements OnInit {
  @Input() parentMessage: string = '';
  contactForm!: FormGroup;
  contact = new ContactusModel();
  x: any;
  constructor(private router: Router, private patternservices: Patient) {}
  ngOnInit() {
    this.contactForm = new FormGroup({
      Name: new FormControl(this.contact.Name, Validators.required),
      Email: new FormControl(this.contact.Email, [
        Validators.required,
        Validators.pattern(this.patternservices.emailPattern),
      ]),
      Subject: new FormControl(this.contact.Subject, Validators.required),
      Message: new FormControl(this.contact.Message),
    });
  }

  ans = '';
  loading = false;
  onSubmit() {
    if (this.contactForm.valid) {
      this.loading = true;
      setTimeout(() => {
        this.ans = 'your details are submitted sucessfuly';

        this.x = this.contactForm.removeValidators;

        this.contactForm.reset();
        this.loading = false;
                this.router.navigate(['indx']);

      }, 2000);
    } else {
      console.log('Form Invalid');
      this.ans = 'enter valid data';
    }
  }
}
