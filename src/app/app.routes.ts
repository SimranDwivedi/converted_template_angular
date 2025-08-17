import { Routes } from '@angular/router';
import { About } from './about/about';
import { Blog } from './blog/blog';
import { Destination } from './destination/destination';
import { Indx } from './indx/indx';
import { BlogSingle } from './blog-single/blog-single';
import { Contact } from './contact/contact';
import { Hotel } from './hotel/hotel';

export const routes: Routes = [
    {path:'' , component:Indx},
    {path:'indx', component:Indx},
    {path:'about', component:About},
    {path:'blog' , component:Blog },
    {path:'destination' , component : Destination },
    {path :'blog-single' , component: BlogSingle},
    {path:'contact' , component : Contact },
    {path :'hotel' , component: Hotel},
];
