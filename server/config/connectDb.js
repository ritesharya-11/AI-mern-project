import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)

        console.log("DATA CONNECTED");
        
    } catch (error) {
        console.log(`database Error ${error}`);
        
        
    }
}
export default connectDb