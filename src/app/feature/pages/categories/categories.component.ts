import { Component, OnInit } from '@angular/core';
import { PopularCategoryService } from '../../../shared/services/categories/popular-category.service';
import { PopularCategory } from '../../../shared/interfaces/category.interface';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  categoriesData !:PopularCategory[] 
  specificCatergory : PopularCategory[] =[]
  categoryName:string=""
  constructor(private categriesService:PopularCategoryService){}
  ngOnInit(): void {
    this.getPopularCategories()
  }

  getPopularCategories(){
    this.categriesService.getPopularCategories().subscribe({
      next:(res:any)=>{
        this.categoriesData = res.data
      }
    })
  }

  getSpecificCategory(id:string){
    this.categriesService.getSpecificCategory(id).subscribe({
        next:(res)=>{
          this.specificCatergory = res.data
        }
    })
  }

}
