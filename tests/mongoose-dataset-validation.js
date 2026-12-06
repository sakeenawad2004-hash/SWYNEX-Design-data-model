
const fs = require("fs");
const path = require("path");
const Listing = require("../models/Listing");

async function validateDataset() {
  const inputPath = path.join(__dirname, "../input/practice-data.csv");
  const outputPath = path.join(
    __dirname,
    "../output/mongoose-validated-listings.json"
  );

  const csv = fs.readFileSync(inputPath, "utf8").replace(/^\uFEFF/, "");
  const lines = csv.trim().split(/\r?\n/);

  const headers = lines[0].split(",").map(header => header.trim());

  const validRecords = [];
  const errors = [];
  const seenIds = new Set();

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",");
    const record = {};

    headers.forEach((header, index) => {
      record[header] = (values[index] || "").trim();
    });

    record.price =
      record.price === "" ? NaN : Number(record.price);

    if (seenIds.has(record.listing_id)) {
      errors.push(`Row ${i + 1}: Duplicate listing_id`);
      continue;
    }

    seenIds.add(record.listing_id);

    const listing = new Listing(record);

    try {
      await listing.validate();
      validRecords.push(record);
    } catch (error) {
      errors.push(`Row ${i + 1}: ${error.message}`);
    }
  }

  fs.writeFileSync(
    outputPath,
    JSON.stringify(validRecords, null, 2)
  );

  console.log("\nMONGOOSE DATASET VALIDATION");
  console.log("---------------------------");
  console.log("Total records:", lines.length - 1);
  console.log("Valid records:", validRecords.length);
  console.log("Invalid records:", errors.length);

  if (errors.length > 0) {
    console.log("\nValidation errors:");
    errors.forEach(error => console.log(error));
  }

  console.log("\nValidated data saved to:");
  console.log(outputPath);
}

validateDataset().catch(console.error);
