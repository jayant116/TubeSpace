import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"




const verifyjwt=asyncHandler(async (req,res,next)=>{

    try {
        const Token =req.cookies?.accessToken;
    
         if(!Token )
         {
            throw new ApiError(400,"Unotherized request")
         }
         
        
         const decodedToken=jwt.verify(Token,process.env.ACCESS_TOKEN_SECRET);
    
    
         const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
             
         if(!user)
         {
            throw new ApiError(400,"Invalid AccessToken")
         }
    
         req.user=user
         next()
    } catch (error) {

        throw new ApiError(401,error?.message || "invalid aceess token")
        
    }


     

})



export { verifyjwt };