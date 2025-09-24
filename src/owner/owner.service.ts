import { Injectable } from '@nestjs/common';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { UpdateOwnerDto } from './dto/update-owner.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Owner } from './entities/owner.entity';
import {Model} from 'mongoose'
@Injectable()
export class OwnerService {
  
constructor(@InjectModel(Owner.name) private ownerModel :Model<Owner>){}
  create(createOwnerDto: CreateOwnerDto) {
    return this.ownerModel.create(createOwnerDto)
  }

  findAll() {
    return this.ownerModel.find().populate('dogs');
  }

  findOne(id: string) {
    return this.ownerModel.findById(id).populate('dogs');
  }

  update(id: string, updateOwnerDto: UpdateOwnerDto) {
    return this.ownerModel.findByIdAndUpdate(id ,updateOwnerDto,{new :true});
  }

  remove(id: string) {
    return this.ownerModel.findByIdAndDelete(id);
  }
}
