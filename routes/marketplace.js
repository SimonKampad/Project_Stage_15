const express = require('express');
const router = express.Router();
const axios = require('axios');
const Marketplace = require('../models/marketplace');

// ✅ API to get your local MongoDB data directly (no changes needed here)
router.get('/api', async (req, res) => {
    const { crop, district } = req.query;
    try {
        const query = {};
        if (crop) query.crops = { $in: [crop] };
        if (district) query.location = { $in: [district] };
        const products = await Marketplace.find(query);
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

// Marketplace route - always use static data from MongoDB
router.get('/', async (req, res) => {
    const { crop, district } = req.query;
    let query = {};
    if (crop && crop !== "") query.commodity = { $regex: crop, $options: 'i' };
    if (district && district !== "") query.district = { $regex: district, $options: 'i' };

    try {
        const products = await Marketplace.find(query);
        let dataDate = products.length > 0 ? products[0].arrival_date : null;
        let noDataMessage = null;
        if (products.length === 0) {
            noDataMessage = "No market data found for the selected criteria.";
        }
        res.render('marketplace', { products, dataDate, noDataMessage });
    } catch (err) {
        console.error("Failed fetching data:", err);
        res.render('marketplace', { 
            products: [], 
            dataDate: null, 
            noDataMessage: "Could not fetch data from the server. Please try again later." 
        });
    }
});

// ✅ Only Fridays: update local DB with latest Kerala data
router.get('/update-kerala', async (req, res) => {
    try {
        // check if today is Friday
        const today = new Date();
        const dayOfWeek = today.getDay(); // Sunday = 0, Friday = 5

        if (dayOfWeek !== 5) {
            return res.send("Today is not Friday. This route only saves data on Fridays.");
        }

        // delete old Friday data
        await Marketplace.deleteMany({});

        // fetch new Friday data for Kerala
        const response = await axios.get(
            'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070',
            {
                params: {
                    'api-key': '579b464db66ec23bdd00000194a092a9f1a34aab722223cb63d89b60',
                    'format': 'json',
                    'filters[state.keyword]': 'Kerala', // Changed for Kerala
                    'limit': 500,
                    'offset': 0
                }
            }
        );

        const saved = [];
        for (let record of response.data.records) {
            const doc = await Marketplace.create({
                name: record.commodity,
                description: `Market: ${record.market}`,
                crops: [record.commodity],
                location: [record.district],
                price: `₹${record.min_price} - ₹${record.max_price}`,
                contact: 'N/A',
                image: "https://via.placeholder.com/300"
            });
            saved.push(doc);
        }

        res.send(`Saved ${saved.length} records to local database for Friday fallback (Kerala).`);

    } catch (err) {
        console.error(err);
        res.status(500).send('Failed to fetch or save data');
    }
});

module.exports = router; 