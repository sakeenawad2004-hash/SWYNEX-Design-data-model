
const Listing = require("../models/Listing");

const tests = [
    {
        id: "T01",
        name: "Normal input",
        data: {
            listing_id: "LISTING-TEST-001",
            provider: "Provider A",
            category: "Home",
            price: 250,
            status: "open"
        },
        expected: "Accepted"
    },
    {
        id: "T02",
        name: "Missing input",
        data: {},
        expected: "Rejected"
    },
    {
        id: "T03",
        name: "Negative price",
        data: {
            listing_id: "LISTING-TEST-003",
            provider: "Provider B",
            category: "Office",
            price: -100,
            status: "open"
        },
        expected: "Rejected"
    }
];

async function runTests() {
    console.log("\nMONGOOSE VALIDATION RESULTS");
    console.log("============================");

    for (const test of tests) {
        const listing = new Listing(test.data);
        let observed = "Accepted";

        try {
            await listing.validate();
        } catch (error) {
            observed = "Rejected";

            console.log("\nValidation errors:");

            Object.keys(error.errors).forEach(field => {
                console.log("-", field, ":", error.errors[field].message);
            });
        }

        console.log("\nTest:", test.id);
        console.log("Name:", test.name);
        console.log("Expected:", test.expected);
        console.log("Observed:", observed);
        console.log("Result:", observed === test.expected ? "PASS" : "FAIL");
        console.log("--------------------------------");
    }
}

runTests();
