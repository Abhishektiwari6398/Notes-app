import {v2 as cloudinary} from "cloudinary";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET,
});

 export const uploadOnCloudinary=async(localFilePath)=>{
    try {
        if(!localFilePath)
            return null;

        const response=await cloudinary.uploader.upload(localFilePath,{
            resource_type:"auto"
        });
        fs.unlinkSync(localFilePath);
        return response;
        
    } catch (error) {
        console.error("Cloudinary Upload Error:",error);
        fs.unlinkSync(localFilePath);
        throw new Error("Failed to upload file to Cloudinary")

        
    }
};
export const deleteOnCloudinary = async (public_id, resource_type="image") => {
    try {
        if (!public_id) return null;

        const result = await cloudinary.uploader.destroy(public_id, {
            resource_type: `${resource_type}`
        });
    } catch (error) {
        return error;
          console.error("delete on cloudinary failed", error);
    };
};