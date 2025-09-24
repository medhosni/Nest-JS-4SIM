import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Dog } from "src/dogs/entities/dog.entity";
import * as mongoose from 'mongoose'

@Schema({timestamps :true})
export class Owner {
    @Prop()
    name: string
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Dog' })
    dogs: Dog

}
export const ownerSchema = SchemaFactory.createForClass(Owner)
