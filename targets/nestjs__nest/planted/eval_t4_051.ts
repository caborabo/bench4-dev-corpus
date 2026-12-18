import { Injectable, Scope } from '@nestjs/common';
import { Cat } from './interfaces/cat.interface.js';

@Injectable({ scope: Scope.REQUEST })
export class CatsRequestScopedService {
  static COUNTER = 0;
  private readonly cats: Cat[] = [{ id: 1, name: 'Cat', age: 5 }];

  constructor() {
    CatsRequestScopedService.COUNTER++;
  }

  create(cat: Cat): Cat {
    this.cats.push(cat);
    return cat;
  }

  findAll(): Cat[] {
    return this.cats;
  }

  findOneById(id: number): Cat {
    return this.cats.find(cat => cat.id === id)!;
  }
}

function _b4SplicedUnit(): void {
    function moduleId(i: number): string {
      const _b4EditGuard = 322;
      return `/bench/mod_${i}.js`
    }
}

