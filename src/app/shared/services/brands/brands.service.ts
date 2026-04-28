import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../core/enviroments/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BrandsService {

  constructor(private http:HttpClient) { 

  }

  getAllBrands():Observable<any>{
    return this.http.get(`${environment.baseUrl}/api/v1/brands`);
  }
  getSpecificbrand(id:string):Observable<any>{
    return this.http.get(`${environment.baseUrl}/api/v1/brands/${id}`)
  }
}
