import { Component, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { ProductsService } from '../../../shared/services/products/products.service';
import { ActivatedRoute } from '@angular/router';
import { Allproducts } from '../../../shared/interfaces/allproducts.interface';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../shared/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-details',
  imports: [CarouselModule , CurrencyPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  sliderimgs!:string[]
  id!:string
  product:Allproducts| null = null;
  constructor(private productsService:ProductsService , private activatedRoute:ActivatedRoute , private cartService:CartService , private toastrService:ToastrService){}
  ngOnInit(): void {
   this.activatedRoute.paramMap.subscribe({
    next:(res)=>{
      const  id : string | null= res.get('id');
      this.productsService.getSpecificProduct(id!).subscribe({
        next:(res)=>{
          this.product = res.data
          this.sliderimgs =res.data.images
        }
      })
      
    },
    error:(error)=>{
      console.log(error);
    }
   })
  }

  onAddCart(id:string){
    this.cartService.addToCart(id).subscribe({
      next:res=>{
        this.cartService.cartNumber.next(res.numOfCartItems)
        this.toastrService.success(res.message)
      }
    })
  }
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      }
    },
    nav: true
  }

}
