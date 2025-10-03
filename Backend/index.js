import env from "dotenv"
env.config({
    path:"./.env"
});
import { connectDB } from "./src/config/db.js";
import {app} from "./app.js";

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000, ()=>{
        console.log(`server listen on port ${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.error("Mongodb connection failed !!!", err);
    
})

