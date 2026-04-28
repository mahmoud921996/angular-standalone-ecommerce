import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'findProduct'
})
export class FindProductPipe implements PipeTransform {

  transform(items: any[], searchString:string): any[] {
    return items.filter((item) => {
    return item.title.toLowerCase().includes(searchString.toLowerCase());
    });
  }

}
