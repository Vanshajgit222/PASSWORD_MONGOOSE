const express = require('express')
const app = express()
const cors = require('cors')
// Enable CORS
app.use(cors());
const bodyparser = require('body-parser')
require('dotenv').config()

const { MongoClient } = require('mongodb');
// or as an es module:
// import { MongoClient } from 'mongodb'

const dotenv = require('dotenv')
dotenv.config()

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'Passop';
const port = 3000
app.use(bodyparser.json())

client.connect();

//Get all th passwords
app.get('/', async(req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const findResult = await collection.find({ }).toArray();
    res.send(findResult)
})

//Post all the  passwords (save)
app.post('/', async(req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const findResult = await collection.insertOne(password);
    res.send({success:true, results:findResult})
})

//Delete a password by id
app.delete('/', async(req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const findResult = await collection.deleteOne(password);
     res.send({success:true, results:findResult})
 
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
