import mongoose,{Schema,Document} from "mongoose"

interface Istudent extends Document{
    FullName:string,
    Email:string,
    age:string,
    Class:string
}

const studentSchema = new Schema({
    FullName:{type:String, required: true},
    Email:{type:String},
    age:{type:String},
    Class:{type:String}

})


export const studentModel = mongoose.model("students",studentSchema)

