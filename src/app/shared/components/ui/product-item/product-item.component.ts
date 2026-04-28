import { Component, Input } from '@angular/core';
import { Allproducts } from '../../../interfaces/allproducts.interface';
import { TermPipe } from '../../../../core/pipes/term.pipe';
import { CurrencyPipe } from '@angular/common';
import { WishlistService } from '../../../services/wishlist/wishlist.service';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-item',
  imports: [TermPipe ,CurrencyPipe,RouterLink],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss'
})
export class ProductItemComponent {
  @Input({required: true}) product!: Allproducts;
  @Input({required:true}) WishIds!:string[];

  constructor(private wishListService:WishlistService , private cartService:CartService , private toastServie :ToastrService){

  }
  addProductToWishlist(id:string){
    if(this.WishIds.includes(id)){
      this.wishListService.removeProductFromWishList(id).subscribe({
        next:(res :any)=>{
          this.wishListService.wishListNumber.next(res.data.length)
          this.WishIds = res.data;
          this.wishListService.wishIDs = this.WishIds
        },
        error:(err)=>{
          console.log(err);
        }
      })
    }else{
      this.wishListService.addProductToWishList(id).subscribe({
        next:(res:any)=>{
          this.wishListService.wishListNumber.next(res.data.length)
          this.WishIds = res.data;
          this.wishListService.wishIDs = this.WishIds
        },
        error:(err)=>{
          console.log(err);
        }
      })
    }
  }

  onAddCart(id:string){
    this.cartService.addToCart(id).subscribe({
      next:res=>{
        this.cartService.cartNumber.next(res.numOfCartItems)
        this.toastServie.success(res.message , "Fresh Cart")
      }
    })
  }
}
