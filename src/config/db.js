const { MongoClient } = require("mongodb");

//connection URL
const uri ="mongodb+srv://lovenith2020_db_user:z2L9uGEiWRoFVsBN@cluster0.kybzamt.mongodb.net/?appName=Cluster0";

//create client
const client = new MongoClient(uri);

const connectionToDb = async () => {
    try {
        //connect to mongoDb
        await client.connect();
        console.log("Connected to MongoDB!");

        //Access to database
        // const database = client.db("blog");

        //Access collection
        // const users = database.collection("users");
    } catch (error) {
        console.log('Connection failed.', error)
        process.exit(1);
    }
}

module.exports = {
    client, connectionToDb
};

