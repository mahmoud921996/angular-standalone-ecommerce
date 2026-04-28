import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss'
})
export class ForgetPasswordComponent implements OnInit {
  step:number = 1;
  isloading:boolean = false
  sussessRegister!:string
  falidRegister!:string
  constructor(private fb:FormBuilder , private authService:AuthService , private router:Router){}
  ngOnInit(): void {

  }
 verifyEmail :FormGroup= new FormGroup({
    email:new FormControl('',[Validators.required, Validators.email]),
  })
  verifyCode:FormGroup = new FormGroup({
    resetCode:new FormControl('',[Validators.required , Validators.pattern(/^[0-9]{6}$/)]),
  })
  resetPassword:FormGroup = new FormGroup({
    email : new FormControl(null ,[Validators.required , Validators.email]),
    newPassword : new FormControl(null ,[Validators.required , Validators.pattern(/^[A-Za-z]\w{4,6}$/)]),
  })

  get emailControl(){
    return this.verifyEmail.get('email')
  }
  get resetCodeControl(){
    return this.verifyCode.get('resetCode')
  }
  get rePasswordResetPassword(){
    return this.resetPassword.get('newPassword')
  }
  get emailresetPassword(){
    return this.resetPassword.get('email')
  }

  verifyEmailSubmit(){
    if(this.verifyEmail.valid){
      this.isloading=true;
      this.authService.verifyEmail(this.verifyEmail.value).subscribe({
        next:(res)=>{
          this.isloading = false;
          if(res.statusMsg == "success"){
            this.step=2
          }
        },error:err=>
          {
            this.isloading=false
          }
      })
    }else{
      this.verifyEmail.markAllAsTouched()
    }
  }
  verifyCodeSubmit(){
    if(this.verifyCode.valid){
      this.isloading=true;
      this.authService.verifyCode(this.verifyCode.value).subscribe({
        next :(res)=>{
          this.isloading=false;
          if(res.statusMsg == 'success'){
            this.step=2
          }
        },error:(err)=>{
          this.isloading=false;
        }
      })
    }else{
      this.verifyCode.markAllAsTouched()
    }
  }
  rePasswordSubmit(){
    if(this.resetPassword.valid){
      this.isloading=true;
      this.authService.resetPassword(this.resetPassword.value).subscribe({
        next:(res)=>{
          this.isloading=false;
          localStorage.setItem("userToken",res.token)
          this.authService.getUserData()

          this.router.navigate(['/home'])
        },error:(err)=>{
          this.isloading=false;
        }
      })
    }
  }
}
