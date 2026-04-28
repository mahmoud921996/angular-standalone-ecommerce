import { AbstractControl } from "@angular/forms";

export function confirmPasswordValidator(controls:AbstractControl){
    const password = controls.get('password');
    const confirmPassword = controls.get('rePassword');
    console.log("confirm password Validator" , confirmPassword?.value)
    console.log(" password Validator" , password?.value)
    if(password?.pristine || confirmPassword?.pristine) return null;
    if(password && confirmPassword && password.value !== confirmPassword.value){
        console.log("password mismatch")
        return {misMatch:true}
    }else{
        return null;
    }
}