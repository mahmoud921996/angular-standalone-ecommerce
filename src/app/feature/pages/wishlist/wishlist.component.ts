import { Component, OnInit } from '@angular/core';
import { Allproducts } from '../../../shared/interfaces/allproducts.interface';
import { TermPipe } from '../../../core/pipes/term.pipe';
import { CurrencyPipe } from '@angular/common';
import { WishlistService } from '../../../shared/services/wishlist/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../shared/services/cart/cart.service';

@Component({
  selector: 'app-wishlist',
  imports: [TermPipe,CurrencyPipe],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit {
  wishListItems: Allproducts[] = [];
  constructor(private wishListService:WishlistService , private toastService:ToastrService , private cartService:CartService){}
  ngOnInit(): void {
    this.getWishList();
  }
  getWishList() {
    this.wishListService.getUserWishList().subscribe({
      next: (res) => {
        this.wishListItems = res.data;
        this.wishListService.wishListNumber.next(res.count)
      },
    })
  }
  removeProductFromWishlist(id: string) {
      this.wishListService.removeProductFromWishList(id).subscribe({
        next: (res) => {
          if(res.status == "success") {
            this.getWishList();
            this.toastService.success(res.message, "Fresh Cart");
          };
        },
      })
  }
  addToCart(id:string){
    this.cartService.addToCart(id).subscribe({
      next: (res) => {
        if(res.status == "success") {
          this.toastService.success(res.message, "Fresh Cart");
          this.cartService.cartNumber.next(res.numOfCartItems);
          this.removeProductFromWishlist(id)
        };
      },
    })
  }
}
