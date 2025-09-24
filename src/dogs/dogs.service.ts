import { Injectable } from '@nestjs/common';
import { CreateDogDto } from './dto/create-dog.dto';
import { UpdateDogDto } from './dto/update-dog.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Dog } from './entities/dog.entity';
import {Model} from 'mongoose'

@Injectable()
export class DogsService {
constructor(@InjectModel(Dog.name) private modelDog :Model<Dog>){}

  //C done 
   create(createDogDto: CreateDogDto)  {

    const createdDog = new this.modelDog(createDogDto)

   return createdDog.save()
    

  }
// getAll done 
 async findAll():Promise<Dog[]> {
  
    return this.modelDog.find()
  }
// get one by _id
 async findOne(id: string) :Promise<Dog> {
    return this.modelDog.findById(id)
  }
// update by _id
 async update(id: string, updateDogDto: UpdateDogDto):Promise<Dog>{
    return this.modelDog.findByIdAndUpdate(id,updateDogDto,{new :true})
  }
// delete By _id
 async remove(id: string) :Promise<any> {
    return this.modelDog.findByIdAndDelete(id);
  }
}
