import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
    private readonly cats :any[]

    findAll():any[]{
        return this.cats

    }
    create(cat :any){
        this.cats.push(cat)
    }


}
