const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.0h8qk0h.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();

        // Use a DB name without spaces
        const db = client.db('ZapShiftDatabase');
        const ParcelCollection = db.collection('parcels');

        // GET all parcels
        app.get('/parcels', async (req, res) => {
            const query = {}
            const { email } = req.query;
            if (email) {
                query.senderEmail = email;
            }
            const cursor = ParcelCollection.find(query);
            const result = await cursor.toArray();
            res.send(result);
        });

        // POST a new parcel
        app.post('/parcels', async (req, res) => {
            try {
                const parcel = req.body;
                const result = await ParcelCollection.insertOne(parcel);
                res.send(result);
            } catch (error) {
                console.error(error);
                res.status(500).send({ error: 'Failed to insert parcel' });
            }
        });

        // MongoDB connection test
        await client.db("admin").command({ ping: 1 });
        console.log("Connected to MongoDB successfully!");

    } catch (error) {
        console.error("MongoDB Connection Error:", error);
    }
}
run().catch(console.dir);

// Root route
app.get('/', (req, res) => {
    res.send('Server is running.');
});

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
