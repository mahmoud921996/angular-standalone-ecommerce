import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OrderService } from '../../services/order/order.service';
import { ActivatedRoute ,Router} from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../shared/services/cart/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit {
  paymentForm !:FormGroup;
  cartId!:string
  isCallingApi=false;
  isCallingApiCash=false
  constructor(private fb:FormBuilder ,private router:Router, private orderService:OrderService , private activatedRoute:ActivatedRoute ,private toastService:ToastrService , private cartService:CartService){}
  ngOnInit(): void {
    this.paymentForm = this.fb.group({
      details:[null , [Validators.required]],
      phone:[null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city:[null,Validators.required]
    })
    this.activatedRoute.paramMap.subscribe({
      next:res=>{
        this.cartId = res.get('id')!;
      }
    })
  }

get detailsControl(){
  return this.paymentForm.get('details')
}
get phoneControl(){
  return this.paymentForm.get('phone')
}
get cityControl(){
  return this.paymentForm.get('city')
}
onCallingOnlinePayment(){
  this.isCallingApi = true;
  if(this.paymentForm.valid){
    this.orderService.onlinePayment(this.paymentForm.value , this.cartId).subscribe({
      next:res=>{
        if(res.status === 'success'){
          open(res.session.url , "_self");
        }
        this.isCallingApi = false;
      },error:err=>{
        this.isCallingApi = false;
      }
    })
    
  }else{
    this.isCallingApi = false;
    this.paymentForm.markAllAsTouched()
  }
}
onCallingCashPayment(){
  this.isCallingApiCash=true
  if(this.paymentForm.valid){
    this.orderService.cashPayment(this.paymentForm.value, this.cartId).subscribe({
      next:res=>{
        if(res.status ==='success'){
          this.cartService.cartNumber.next(0);
          this.toastService.success(res.status , 'Fresh Cart');
          this.router.navigate(['/allorders'])
        }
        this.isCallingApiCash = false;
      },error:err=>{
        this.isCallingApiCash = false;
        this.paymentForm.markAllAsTouched()
      }
    })
  }
}
}
