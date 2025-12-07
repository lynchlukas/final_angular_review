import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rating'
})
export class RatingPipe implements PipeTransform {

  transform(value: number): string {
    let totalStar = 5;
    let result = '';
    let fullStar = value;

    for (let i = 0; i < fullStar; i++) {
      result = result + "★";
    }

    for (let i = totalStar; i > fullStar; i--) {
      result = result + "☆";
    }

    return result;
  }

}
