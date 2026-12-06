
# SWYNEX - Service Marketplace Data Model

## 1. Project Overview

This project is part of Task 1 of the SWYNEX MERN Stack Development Internship.

The objective is to design a data model for a simulated service marketplace.

The project defines a listing collection, its fields, data types, validation rules and validation test cases.

## 2. Tools Used

- Visual Studio Code
- Node.js
- JavaScript
- JSON
- CSV
- MongoDB BSON JSON Schema format
- Mongoose (ODM)
- MongoDB Schema Validation

## 3. Input Dataset

The project uses the supplied practice-data.csv file.

The dataset contains:
- 24 synthetic records
- 5 fields

Fields:
- listing_id
- provider
- category
- price
- status

The original input file is preserved without modification.

## 4. Data Model

Collection name: listings

Each document represents one service listing.

Example:

{
  "listing_id": "LISTING-0001",
  "provider": "Provider C",
  "category": "Electronics",
  "price": 352,
  "status": "open"
}

## 5. Validation Rules

| Field | Rule |
|---|---|
| listing_id | Required, unique string |
| provider | Required, non-empty string |
| category | Required, non-empty string |
| price | Required, numeric and non-negative |
| status | Required; open, pending or closed |

The allowed status values are based on the supplied dataset and documented as a project assumption.

## 6. Validation Tests

Three test cases were created:

1. Normal input: A valid listing should be accepted.
2. Missing input: An empty object should be rejected.
3. Constraint violation: A listing with a negative price should be rejected.

The actual observed results and evidence are recorded in the validation results CSV file.

## 7. Dataset Validation

A JavaScript program was created to validate the supplied practice dataset.

It checks required fields, field types, unique listing IDs, non-negative prices and allowed status values.

Valid records are saved separately in:

output/validated-listings.json

## 8. Assumptions

- The dataset contains fictional practice information.
- Each record represents one listing.
- Listing IDs must be unique.
- Price is numeric and cannot be negative.
- Currency and price units are unspecified.
- Missing required values are not silently replaced.
- Allowed statuses are open, pending and closed.

## 9. Limitations

- The dataset is synthetic and contains no real marketplace transactions.
- No currency or price unit is provided.
- The project focuses on listing data modelling.
- No live marketplace, authentication or payment functionality is implemented.
- Validation is demonstrated using local Node.js scripts; a live MongoDB database is not configured.

## 10. How to Run

Run the individual validation tests:

node tests/validation-test.js

Validate the supplied dataset:

node tests/validate-dataset.js

## 11. Project Output

- MongoDB-style listing schema
- Original practice dataset
- Validated JSON output
- Validation test results
- Evidence screenshots
- Project assumptions and documentation

## Mongoose Validation

A Mongoose Listing model was created with validation rules.

Three test cases were executed using Mongoose document validation:
- Normal input: Accepted
- Missing input: Rejected
- Negative price: Rejected

All three tests passed.

Validation was performed locally without connecting to a MongoDB server.
