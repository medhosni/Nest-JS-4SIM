import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DogsService } from './dogs.service';
import { CreateDogDto } from './dto/create-dog.dto';
import { UpdateDogDto } from './dto/update-dog.dto';

@Controller('dogs')
export class DogsController {
  constructor(private readonly dogsService: DogsService) {}
//ok
  @Post()
  create(@Body() createDogDto: CreateDogDto) {
    return   this.dogsService.create(createDogDto);
  }
//ok
  @Get()
  async findAll() {
    return await this.dogsService.findAll();
  }

  @Get(':id')
  async  findOne(@Param('id') id: string) {
    return await this.dogsService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDogDto: UpdateDogDto) {
    return await this.dogsService.update(id, updateDogDto);
  }

  @Delete(':id')
  async  remove(@Param('id') id: string) {
    return await this.dogsService.remove(id);
  }
}
