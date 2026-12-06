
# Data Model – Assumptions and Decisions

## Project
Simulated Service Marketplace

## Input
Supplied practice-data.csv containing 24 synthetic records.

## Assumptions

1. Each listing represents one service listing.
2. listing_id is the unique identifier.
3. Provider names are fictional.
4. Category is stored as a string.
5. Price is stored as a numeric value.
6. No currency or price unit was specified.
7. Allowed listing statuses are open, pending and closed.
8. All five fields are mandatory.
9. Price cannot be negative.
10. Original input data will remain unchanged.

## Decisions

- Database: MongoDB
- Collection: listings
- Schema validation: MongoDB JSON Schema
- Unique index: listing_id
- Missing required values will be rejected.
- Invalid status values will be rejected.

## Limitations

- The dataset contains synthetic practice information.
- No real customer or provider information is available.
- Currency and pricing units are unspecified.
- The task does not require a complete marketplace application.


## Additional Implementation Decisions

- A Mongoose Listing model was created to implement the listing validation rules.
- Mongoose document validation was performed locally without connecting to MongoDB.
- The supplied 24 records were validated using the Mongoose model.
- All 24 records passed validation, with 0 invalid records.
- Duplicate listing IDs were checked separately in the validation script.
- Validated records were saved in output/mongoose-validated-listings.json.
