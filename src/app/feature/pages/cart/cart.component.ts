import { Component, OnDestroy, OnInit } from '@angular/core';
import { CartService } from '../../../shared/services/cart/cart.service';
import { Cart } from '../../../shared/interfaces/cart.interface';
import { Subscription } from 'rxjs';
import { CurrencyPipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe,RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit , OnDestroy {
  constructor(private cartService:CartService , private taostService:ToastrService){}

  cartInfo:Cart = {} as Cart ;
  cartInfoLength:number = 0
  subGetAllCarts!:Subscription;

  ngOnInit(): void {
    this.getAllCart()
  }
  getAllCart(){
    this.subGetAllCarts = this.cartService.getAllCart().subscribe({
      next:(res)=>{
        this.cartInfo = res.data
        this.cartInfoLength = this.cartInfo.products.length
      }
    })
  }
  onUpdateProductQuantity(id:string , quantity :number){
    this.cartService.updateProductQuantity(id,quantity).subscribe({
      next:(res)=>{
        this.cartInfo = res.data
        this.taostService.success(res.status , "Fresh Cart");
      }
    })

  }
  onRemoveItem(id:string){
    this.cartService.deleteItemFromCart(id).subscribe({
      next:(res)=>{
        this.cartInfo = res.data
        this.cartService.cartNumber.next(res.numOfCartItems)
        this.taostService.success(res.status , "Fresh Cart");
        this.cartInfoLength=this.cartInfo.products.length
      }
    })
  }
  onClearCart(){
    this.cartService.deleteAllCart().subscribe({
      next:(res)=>{
        this.cartInfo = {} as Cart;
        this.cartService.cartNumber.next(0)
        this.taostService.success(res.message, "Fresh Cart");
        this.cartInfoLength = 0;
      }
    })
  }
  ngOnDestroy(): void {
    this.subGetAllCarts.unsubscribe();
  }
}
