import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ageFormat',
  standalone: true
})
export class AgeFormatPipe implements PipeTransform {
  transform(value: number | undefined | null): string {
    if (value === undefined || value === null) return '';
    return value + ' ans';
  }
}