import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Indx } from './indx/indx';
import { About } from './about/about';
import { Blog } from './blog/blog';
import { BlogSingle } from './blog-single/blog-single';
import { Contact } from './contact/contact';
import { Destination } from './destination/destination';
import { Hotel } from './hotel/hotel';
import { Main } from './main/main';
import { Nav } from './nav/nav';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [RouterOutlet,Indx,About,Blog,BlogSingle,Contact,Destination,Hotel,Main,Nav, FormsModule],
  templateUrl:'./app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pacific');
}


