import mongoose, {Schema} from "mongoose";


const projectScheme = new Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    describtion:{
        type:String,
    },
    createdBy:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{timestamps:true})

export const Project = mongoose.model("Project",projectScheme)