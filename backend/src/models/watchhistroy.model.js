import mongoose,{Schema} from "mongoose";


const watchhistorySchema= new Schema({
     
     user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
     },
     video:{
        type:Schema.Types.ObjectId,
        ref:"Video",
        required:true
     }



},{timestamps:true})

export const Watchhistory= mongoose.model('Watchhistory',watchhistorySchema)