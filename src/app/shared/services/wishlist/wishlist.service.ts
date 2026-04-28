import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../core/enviroments/enviroment';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  wishListNumber: BehaviorSubject<number> = new BehaviorSubject(0);
  wishIDs: string[] = []
  constructor(private http:HttpClient) { }
  addProductToWishList(productId:string){
    return this.http.post(`${environment.baseUrl}/api/v1/wishlist`,{productId});
  }
  getUserWishList():Observable<any>{
    return this.http.get(`${environment.baseUrl}/api/v1/wishlist`);
  }
  removeProductFromWishList(productId:string):Observable<any>{
    return this.http.delete(`${environment.baseUrl}/api/v1/wishlist/${productId}`)
  }
}
