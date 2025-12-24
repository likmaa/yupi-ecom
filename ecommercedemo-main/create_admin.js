import mongoose from 'mongoose';
import { userModel } from './src/models/user.model.js';
import dotenv from 'dotenv';
dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/yupiBackend');
        console.log('Connected to MongoDB');

        const adminUser = {
            name: 'Admin User',
            username: 'admin',
            email: 'admin@yupi.com',
            password: 'password123',
            role: 'admin', // Though not in schema explicit enum, beneficial to add if schema changes or logic checks it
            isActive: true,
            verified: true
        };

        // Check if exists
        const exists = await userModel.findOne({ email: adminUser.email });
        if (exists) {
            console.log('Admin user already exists');
            // Update password to be sure
            exists.password = 'password123';
            await exists.save();
            console.log('Admin password reset to: password123');
        } else {
            const user = new userModel(adminUser);
            await user.save();
            console.log('Admin user created successfully');
        }

        mongoose.disconnect();
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
