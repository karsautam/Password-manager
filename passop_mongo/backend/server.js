import express from 'express';
import dotenv from 'dotenv';
import { MongoClient, ObjectId } from 'mongodb';
import bodyParser from 'body-parser';
import cors from 'cors'

dotenv.config();

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const app = express();
const port = 3000;
const dbName = 'PassOP';
app.use(bodyParser.json());
app.use(cors());

await client.connect();
const db = client.db(dbName);

// Get all passwords
app.get('/', async (req, res) => {
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult);
});

// Save a Password
app.post('/', async (req, res) => {
    const password = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.insertOne(password);
    res.send({ success: true, result: findResult });
});

// Delete a password
app.delete('/', async (req, res) => {
    const { _id } = req.body;
    const collection = db.collection('passwords');
    try {
        const result = await collection.deleteOne({ _id: new ObjectId(_id) });
        res.send({ success: true, result });
    } catch (err) {
        res.status(500).send({ success: false, error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});