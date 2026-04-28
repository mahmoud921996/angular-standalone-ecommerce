import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../core/enviroments/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PopularCategoryService {

  constructor(private http:HttpClient) { }


  getPopularCategories():Observable<any>{
   return this.http.get(`${environment.baseUrl}/api/v1/categories`)
  }
  getSpecificCategory(id:string):Observable<any>{
    return this.http.get(`${environment.baseUrl}/api/v1/categories/${id}/subcategories`);
  }
}
