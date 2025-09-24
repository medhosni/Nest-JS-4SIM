import { Module } from '@nestjs/common';
import { DogsService } from './dogs.service';
import { DogsController } from './dogs.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Dog, dogSchema } from './entities/dog.entity';

@Module({
  imports :[MongooseModule.forFeature([{name : Dog.name,schema :dogSchema}])],
  controllers: [DogsController],
  providers: [DogsService],
})
export class DogsModule {}
