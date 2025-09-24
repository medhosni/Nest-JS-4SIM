import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import {HydratedDocument} from 'mongoose'
import { timestamp } from "rxjs";


export type dogDocument  = HydratedDocument<Dog>
@Schema({timestamps:true})
export class Dog {
@Prop({required :true})
name :string
@Prop()
age:number

}

export const dogSchema = SchemaFactory.createForClass(Dog)
