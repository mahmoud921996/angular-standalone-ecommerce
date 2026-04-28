import { Component, OnInit } from '@angular/core';
import { BrandsService } from '../../../shared/services/brands/brands.service';
import { Brand } from '../../interface/brand.interface';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent implements OnInit {
constructor(private brandsService:BrandsService){}
  ngOnInit(): void {
    this.getAllbarands()
  }
allBrands!:Brand[]
specificBrand!:Brand | null

getAllbarands(){
  this.brandsService.getAllBrands().subscribe({
    next:(res)=>{
      this.allBrands = res.data
    }
  })
}
getSpecificBrand(id:string){
  this.brandsService.getSpecificbrand(id).subscribe({
    next:(res)=>{
      this.specificBrand = res.data
    }
  })
}
removeBrandData(){
  this.specificBrand = null
}
}
