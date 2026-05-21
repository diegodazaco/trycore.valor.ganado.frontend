import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'jsonSum', standalone: true, pure: false })
export class JsonSumPipe implements PipeTransform {
  transform(items: any[], key: string): number {
    if (!items || !key) return 0;
    return items.reduce((acc, item) => acc + (Number(item[key]) || 0), 0);
  }
}
