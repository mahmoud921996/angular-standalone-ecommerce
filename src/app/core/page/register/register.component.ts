import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { confirmPasswordValidator } from '../../validations/confirmPassword.validator';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  iscalingApi:boolean = false
  sussessRegister!:string
  falidRegister!:string
  registerForm:any;
  constructor(private fb: FormBuilder, private authService :AuthService, private router :Router) {
 
  }
  ngOnInit(): void {
    this.registerForm=this.fb.group({
      name: [null, [Validators.required , Validators.minLength(3),Validators.maxLength(20)]],
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required,Validators.pattern(/^[A-Za-z]\w{6,}$/)]],
      rePassword: [null,[Validators.required]] ,
      phone: [null , [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]],

    },{
      validators: confirmPasswordValidator,
    }) 
  }
  getControlName(controlName:string){
    return this.registerForm?.get(controlName)
  }
  submitRegisterForm(){
    this.falidRegister='';
    console.log("form data" , this.registerForm.value)
    if(this.registerForm.valid){
      console.log("form is valid")
      this.iscalingApi=true
      this.authService.register(this.registerForm.value).subscribe({
        next:(res)=>{
            this.iscalingApi=false;
            this.sussessRegister=res.message
            setTimeout(()=>{
              this.router.navigate(['/login/login'])
            },1000)
        }, error: (err) =>{
          this.iscalingApi = false
          this.falidRegister = err.error.message
          console.log(err)
        }
      })
    }else{
      this.registerForm.markAllAsTouched()
    }
  }
}
