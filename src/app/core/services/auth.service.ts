import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../enviroments/enviroment';
import { Observable } from 'rxjs';
import { jwtDecode } from "jwt-decode";
import { userData } from '../interface/user-data';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http : HttpClient) { }

  userData!:userData;   
  userId!:string
  login(data:{email:string , password:string}):Observable<any>{
    return this.http.post(`${environment.baseUrl}/api/v1/auth/signin` , data)
  }
  register(data:object):Observable<any>{
    return this.http.post(`${environment.baseUrl}/api/v1/auth/signup`, data)
  }
  verifyEmail(data:object) :Observable<any>{
    return this.http.post(`${environment.baseUrl}/api/v1/auth/forgotPasswords`,data)
  }
  verifyCode(data:object) :Observable<any>{
    return this.http.post(`${environment.baseUrl}/api/v1/auth/verifyResetCode`,data)
  }
  resetPassword(data:object) :Observable<any>{
    return this.http.put(`${environment.baseUrl}/api/v1/auth/resetPassword`,data)
  }


  getUserData(){
    this.userData = jwtDecode(localStorage.getItem('userToken')!)
    this.userId = this.userData.id
  }
}


