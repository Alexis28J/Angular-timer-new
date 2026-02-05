import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'badWordPipe',
})
export class BadWordPipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
