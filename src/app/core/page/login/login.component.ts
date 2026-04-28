import { Component, OnInit } from '@angular/core';
import {Form, FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms"
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule

  ],
  templateUrl: './login.component.html',
  
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  constructor(private fb: FormBuilder , private authService :AuthService , private router :Router) {}
  loginForm:any;
  iscalingApi:boolean = false
  sussessRegister!:string
  falidRegister!:string
  ngOnInit(): void {
    this.loginForm =this.fb.group({
      email:['' , [Validators.required , Validators.email]],
      password:['',[Validators.required , Validators.minLength(6)]]
    })
  }
  get emailControl(){
    return this.loginForm?.get('email')
  }
  get passwordControl(){
    return this.loginForm.get('password')
  }
  onSubmit(){
    this.falidRegister =''
    if(this.loginForm.valid){

      this.authService.login(this.loginForm.value).subscribe({
        next:(res)=>{
          this.iscalingApi= false;
          this.sussessRegister=res.message;
          setTimeout(() => {
            localStorage.setItem('userToken' , res.token)
            this.authService.getUserData()
            this.router.navigate(['/home'])
          }, 1000);
        },
        error:(err)=>{
          this.iscalingApi= false;
          this.falidRegister=err.error.message;
        }
      })
    }else{
      this.loginForm.markAllAsTouched()
    }
  }


}
