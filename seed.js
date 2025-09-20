require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

async function seedData() {
    try {
        // Kết nối MongoDB
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("✅ MongoDB connected for seeding");

        // Xóa dữ liệu cũ
        await Supplier.deleteMany({});
        await Product.deleteMany({});

        // Thêm supplier mẫu
        const suppliers = await Supplier.insertMany([
            { name: "ABC Corp", address: "123 Main St", phone: "0909123456" },
            { name: "XYZ Ltd", address: "456 Market St", phone: "0912345678" }
        ]);

        // Thêm product mẫu
        await Product.insertMany([
            { name: "Laptop", address: "Warehouse A", phone: "0909000111", supplierId: suppliers[0]._id },
            { name: "Phone", address: "Warehouse B", phone: "0909222333", supplierId: suppliers[1]._id }
        ]);

        console.log("🌱 Seed data inserted successfully!");
        process.exit();

    } catch (err) {
        console.error("❌ Error seeding data:", err);
        process.exit(1);
    }
}

seedData();
    