import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductItemComponent } from '../../../../shared/components/ui/product-item/product-item.component';
import { Router } from '@angular/router';
import { ProductsService } from '../../../../shared/services/products/products.service';
import { Allproducts } from '../../../../shared/interfaces/allproducts.interface';
import { FindProductPipe } from '../../../../core/pipes/find-product.pipe';
import { WishlistService } from '../../../../shared/services/wishlist/wishlist.service';

@Component({
  selector: 'app-home-products',
  imports: [FormsModule , ProductItemComponent,FindProductPipe],
  templateUrl: './home-products.component.html',
  styleUrl: './home-products.component.scss'
})
export class HomeProductsComponent implements OnInit {
  WishlistIds:string[]=[]
  constructor(public router:Router , private productsService:ProductsService ,private wishListService:WishlistService){}
  ngOnInit(): void {
   this.getAllProducts()
  }
  textSearch="";
  allProducts :Allproducts[]=[]
  getAllProducts(){
    this.productsService.getAllProducts().subscribe({
      next:(res)=>{
        this.allProducts = res.data
      },
      error: (err) => {
        console.log(err);
      },
    })
  }

  getWishListItems(){
    return this.wishListService.getUserWishList().subscribe({
      next:(res:any)=>{
        for(let i = 0 ; i < res.count;i++){
          this.WishlistIds.push(res.data[i].id)
        }
        this.wishListService.wishIDs = this.WishlistIds
      }
    })
  }
}
