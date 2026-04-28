import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order/order.service';
import { AuthService } from '../../../core/services/auth.service';
import { AllOrder } from '../../interface/order.interface';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-allorders',
  imports: [DatePipe,CurrencyPipe],
  templateUrl: './allorders.component.html',
  styleUrl: './allorders.component.scss'
})
export class AllordersComponent implements OnInit {
  AllOrders: AllOrder[] = [];

constructor(private orderService:OrderService , private authService:AuthService){

}
  ngOnInit(): void {
    this.authService.getUserData();
    this.getAllOrders();
  }

  getAllOrders(){
    this.orderService.getAllUserOrders(this.authService.userId).subscribe({
      next:(res)=>{
        this.AllOrders = res;
        this.orderService.ordersNumber.next(res.length)
      }
    })
  }
}
