import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HttpClientModule} from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './commonComponents/navbar/navbar.component';
import { FooterComponent } from './commonComponents/footer/footer.component';
import { WelcomeComponent } from './navigatingComponents/welcome/welcome.component';
import { PagenotFoundComponent } from './navigatingComponents/pagenot-found/pagenot-found.component';
import { ProductsComponent } from './navigatingComponents/products/products.component';
import { RegisterComponent } from './navigatingComponents/register/register.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductDetailsComponent } from './navigatingComponents/product-details/product-details.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    WelcomeComponent,
    PagenotFoundComponent,
    ProductsComponent,
    RegisterComponent,
    ProductDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
