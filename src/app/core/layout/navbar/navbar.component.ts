import { Component, inject, Input, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../../shared/services/cart/cart.service';
import { OrderService } from '../../../feature/services/order/order.service';
import { WishlistService } from '../../../shared/services/wishlist/wishlist.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit{
  @Input({required: true}) isAuth!: boolean;
  constructor(private  authService:AuthService , private cartService:CartService , private orderService:OrderService , private wishListService:WishlistService) { }
  cartNumber :number =0
  ordersNumber:Number = 0;
  wishListNumber:number = 0;
  ngOnInit(): void {
    if(this.isAuth){
      this.getCart()
      this.cartService.cartNumber.subscribe((res)=> this.cartNumber = res)
      this.orderService.ordersNumber.subscribe((res) => this.ordersNumber=res)
      this.wishListService.wishListNumber.subscribe((res) => this.wishListNumber = res)
    } 
  }
 
getCart(){
  this.cartService.getAllCart().subscribe({
    next:res=>{
      this.cartService.cartNumber.next(res.numOfCartItems)
    }
  })
}
  toggleNavbar(ulList: HTMLElement) {
    ulList.classList.toggle('hidden');
  }

}
