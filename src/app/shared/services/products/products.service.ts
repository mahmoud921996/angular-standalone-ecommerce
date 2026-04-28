import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../core/enviroments/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http:HttpClient) {

   }

   getAllProducts():Observable<any>{
    return this.http.get(`${environment.baseUrl}/api/v1/products`);
   }
   getSpecificProduct(id:string):Observable<any>{
    return this.http.get(`${environment.baseUrl}/api/v1/products/${id}`);
   }
}
