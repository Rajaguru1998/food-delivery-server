import mongoose from "mongoose";
const mongodbUrl="mongodb+srv://ravanaraj06:rajaguru1234@cluster0.ppxww98.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
export const connectDB = async () => {
  await mongoose
    .connect(
      mongodbUrl
    )
    .then(() =>console.log("DB Connected"));
};
