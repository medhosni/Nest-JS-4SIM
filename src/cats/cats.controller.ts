import { Body, Controller, Get, Post } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './DTO/createCatDto';


@Controller('cats')
export class CatsController {
 constructor (private catService :CatsService){}


    @Get()
    findAll(): any[] {
        return this.catService.findAll()
    }

    @Post()
    async addCat(@Body() createcatdto :CreateCatDto){
        this.addCat(createcatdto)

    }
}
