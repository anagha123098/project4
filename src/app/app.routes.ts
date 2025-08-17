import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { SinglaPage } from './pages/singla-page/singla-page';

export const routes: Routes = [

    {
        path:"",
        component:Home
    },
    {
        path:"product",
        component:Product

    },
    {
        path:"contact",
        component:Contact
    },
    {
        path:'products/:id',
        component:SinglaPage
    }

];
