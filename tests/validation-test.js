
const requiredFields = [
    "listing_id",
    "provider",
    "category",
    "price",
    "status"
];

function validateListing(data) {

    if (
        data === null ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return "Rejected: Input must be an object";
    }

    for (const field of requiredFields) {
        if (
            !(field in data) ||
            data[field] === null ||
            data[field] === ""
        ) {
            return `Rejected: Missing field ${field}`;
        }
    }

    if (
        typeof data.listing_id !== "string" ||
        typeof data.provider !== "string" ||
        typeof data.category !== "string"
    ) {
        return "Rejected: Invalid field type";
    }

    if (
        typeof data.price !== "number" ||
        data.price < 0
    ) {
        return "Rejected: Price must be a non-negative number";
    }

    if (!["open", "pending", "closed"].includes(data.status)) {
        return "Rejected: Invalid status";
    }

    return "Accepted";
}

// TEST 1: Normal input
const test1 = {
    listing_id: "LISTING-TEST-001",
    provider: "Provider A",
    category: "Home",
    price: 250,
    status: "open"
};

// TEST 2: Missing input
const test2 = {};

// TEST 3: Negative price
const test3 = {
    listing_id: "LISTING-TEST-003",
    provider: "Provider B",
    category: "Office",
    price: -100,
    status: "open"
};

const tests = [
    { id: "T01", name: "Normal input", data: test1 },
    { id: "T02", name: "Missing input", data: test2 },
    { id: "T03", name: "Negative price", data: test3 }
];

console.log("SERVICE MARKETPLACE - VALIDATION RESULTS");
console.log("----------------------------------------");

tests.forEach(test => {
    console.log(test.id + " - " + test.name);
    console.log("Result:", validateListing(test.data));
    console.log("----------------------------------------");
});
