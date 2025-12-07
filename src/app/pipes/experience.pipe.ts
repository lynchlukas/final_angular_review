import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experience'
})
export class ExperiencePipe implements PipeTransform {

  transform(value: number): string {
    if(value !== 0){
      return `${value} years of experience`;
    } else {
      return "New Sitter"
    }

  }

}
