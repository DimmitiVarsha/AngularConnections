import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigatingComponents/welcome/welcome.component';
import { ProductsComponent } from './navigatingComponents/products/products.component';
import { PagenotFoundComponent } from './navigatingComponents/pagenot-found/pagenot-found.component';
import { ProductDetailsComponent } from './navigatingComponents/product-details/product-details.component';

const routes: Routes = [
  
  {path:'',component:WelcomeComponent},
  {path:'product',component:ProductsComponent},
  {path:'productDetail/:productId',component:ProductDetailsComponent},
  {path:'**',component:PagenotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
