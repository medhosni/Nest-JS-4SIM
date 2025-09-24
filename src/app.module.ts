import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { DogsModule } from './dogs/dogs.module';
import { MongooseModule } from '@nestjs/mongoose';
import { OwnerModule } from './owner/owner.module';

@Module({
  imports: [CatsModule,DogsModule,OwnerModule,MongooseModule.forRoot('mongodb://mongo/7ilmy')],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
