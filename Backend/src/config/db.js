import mongoose from "mongoose";

export const  connectDB=async()=>{
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URL}`);
        console.log('Mongodb connected successfully !! DB HOST:',connectionInstance.connection.host);

    } catch (error) {
        console.log('Mongodb connection failed',error);
        process.exit(1);
    }
};