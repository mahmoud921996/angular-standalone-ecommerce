import { Component, OnInit } from '@angular/core';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Brand } from '../../../interface/brand.interface';
import { BrandsService } from '../../../../shared/services/brands/brands.service';
@Component({
  selector: 'app-brands',
  imports: [CarouselModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent  implements OnInit{
  constructor(private brandsService:BrandsService) { }

  allbrands!: Brand[]
  
  ngOnInit(): void {
      this.getAllBrands()
  }
  getAllBrands(){
    this.brandsService.getAllBrands().subscribe((res:any)=>{
      this.allbrands = res.data
    })
  }

  brandOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    autoplay: true,
    autoplayTimeout: 1000,
    autoplaySpeed: 500,
    pullDrag: false,
    dots: false,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 3
      },
      740: {
        items: 5
      },
      940: {
        items: 7
      }
    },
  };
}
