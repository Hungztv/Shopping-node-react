import mongoose from 'mongoose';
export const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Kết nối DB thành công");
    } catch (error) {
        console.log("Lỗi kết nối DB", error);
        process.exit(1); // Thoát khỏi quá trình nếu không kết nối được DB
    }
};
