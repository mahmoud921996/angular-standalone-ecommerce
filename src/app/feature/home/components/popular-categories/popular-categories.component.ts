import { Component, OnInit } from '@angular/core';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { PopularCategory } from '../../../../shared/interfaces/category.interface';
import { PopularCategoryService } from '../../../../shared/services/categories/popular-category.service';
@Component({
  selector: 'app-popular-categories',
  imports: [CarouselModule],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.scss'
})
export class PopularCategoriesComponent implements OnInit {
  constructor(private popularCatgService:PopularCategoryService) { }
  popularCategories:PopularCategory[] = []

  ngOnInit(): void {
      this.popularCatgService.getPopularCategories().subscribe({
        next:(res)=>{
          this.popularCategories = res.data
        }
      })
  }
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    autoplay: true,
    pullDrag: false,
    dots: false,
    autoplayTimeout: 1000,
    autoplaySpeed: 900,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 4
      },
      940: {
        items: 7
      }
    },
  }
}
