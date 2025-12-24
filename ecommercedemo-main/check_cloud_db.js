import mongoose from 'mongoose';

const uri = "mongodb+srv://aniish:Redeyecreation986@cluster0.kh6gomi.mongodb.net/yupiBackend?retryWrites=true&w=majority";

const checkConnection = async () => {
    try {
        console.log('Attempting to connect to Cloud MongoDB...');
        await mongoose.connect(uri);
        console.log('Connected successfully to Cloud MongoDB!');

        // List collections to ensure read access
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));

        mongoose.disconnect();
    } catch (error) {
        console.error('Connection failed:', error.message);
        process.exit(1);
    }
};

checkConnection();
