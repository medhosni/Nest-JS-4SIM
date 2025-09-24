import { Module } from '@nestjs/common';
import { OwnerService } from './owner.service';
import { OwnerController } from './owner.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Owner, ownerSchema,  } from './entities/owner.entity';


@Module({
  imports :[MongooseModule.forFeature([{name : Owner.name,schema :ownerSchema}])],
  controllers: [OwnerController],
  providers: [OwnerService],
})
export class OwnerModule {}
