import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Cart } from './pages/cart/cart';
import { Contact } from './pages/contact/contact';
import { ProductDetails } from './pages/product-details/product-details';

export const routes: Routes = [

    {path: '', component: Home},
    {path: 'shop', component: Products},
    {path: 'products', component: Products},
    {path: 'product/:id', component: ProductDetails},
    {path: 'cart', component: Cart},
    {path: 'contact', component: Contact},
    {path: '**', redirectTo: ''},
];
