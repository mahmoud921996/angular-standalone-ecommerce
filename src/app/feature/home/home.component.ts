import { Component } from '@angular/core';
import { HeroComponent } from "./components/hero/hero.component";
import { HomeOffersComponent } from './components/home-offers/home-offers.component';
import { BrandsComponent } from './components/brands/brands.component';
import { ShowMoreComponent } from './components/show-more/show-more.component';
import { HomeOverviewComponent } from './components/home-overview/home-overview.component';
import { PopularCategoriesComponent } from './components/popular-categories/popular-categories.component';
import { HomeProductsComponent } from './components/home-products/home-products.component';

@Component({
  selector: 'app-home',
  imports: [HeroComponent,HomeOffersComponent,BrandsComponent,ShowMoreComponent,HomeOverviewComponent ,PopularCategoriesComponent,HomeProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
