
const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
    {
        listing_id: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        provider: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            required: true,
            enum: ["open", "pending", "closed"]
        }
    },
    {
        timestamps: true
    }
);

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
