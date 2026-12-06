
const fs = require("fs");

// Read the original SWYNEX practice dataset
const csv = fs.readFileSync(
    "input/practice-data.csv",
    "utf8"
).trim();

const lines = csv.split(/\r?\n/);
const headers = lines[0].split(",");

const records = lines.slice(1).map(line => {
    const values = line.split(",");
    const record = {};

    headers.forEach((header, index) => {
        record[header] = values[index];
    });

    // Convert price into a number
    record.price = Number(record.price);

    return record;
});

const validRecords = [];
const errors = [];
const seenIds = new Set();

records.forEach((record, index) => {
    const rowNumber = index + 2;
    const issues = [];

    // Check required fields
    for (const field of headers) {
        if (
            record[field] === undefined ||
            record[field] === null ||
            record[field] === ""
        ) {
            issues.push(`Missing ${field}`);
        }
    }

    // Check unique listing ID
    if (record.listing_id) {
        if (seenIds.has(record.listing_id)) {
            issues.push("Duplicate listing_id");
        } else {
            seenIds.add(record.listing_id);
        }
    }

    // Check data types
    if (
        typeof record.listing_id !== "string" ||
        typeof record.provider !== "string" ||
        typeof record.category !== "string"
    ) {
        issues.push("Invalid text field");
    }

    // Check price
    if (!Number.isFinite(record.price) || record.price < 0) {
        issues.push("Invalid price");
    }

    // Check status
    if (!["open", "pending", "closed"].includes(record.status)) {
        issues.push("Invalid status");
    }

    if (issues.length === 0) {
        validRecords.push(record);
        console.log(`Row ${rowNumber}: VALID`);
    } else {
        errors.push({
            row: rowNumber,
            listing_id: record.listing_id,
            issues
        });

        console.log(`Row ${rowNumber}: INVALID - ${issues.join(", ")}`);
    }
});

// Save valid records separately
fs.mkdirSync("output", { recursive: true });

fs.writeFileSync(
    "output/validated-listings.json",
    JSON.stringify(validRecords, null, 2)
);

// Print summary
console.log("\n========== DATASET SUMMARY ==========");
console.log("Total records:", records.length);
console.log("Valid records:", validRecords.length);
console.log("Invalid records:", errors.length);

if (errors.length > 0) {
    console.log("Validation errors:", JSON.stringify(errors, null, 2));
}
