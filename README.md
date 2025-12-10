# MongoDB Guide and Practical Examples

## Introduction to MongoDB
MongoDB is a NoSQL database that stores data in a flexible, JSON-like format. It is designed for scalability, high performance, and ease of development. Unlike relational databases, MongoDB uses collections and documents instead of tables and rows.

### Key Features:
- **Document-Oriented**: Data is stored in BSON (Binary JSON) format.
- **Schema-less**: Collections do not enforce a fixed schema.
- **Scalable**: Supports horizontal scaling through sharding.
- **Rich Query Language**: Provides powerful querying and aggregation capabilities.

---

## About `mongodb.js`
The `mongodb.js` file is a compilation of MongoDB commands and examples. It serves as a reference for various MongoDB operations, including creating collections, inserting documents, querying data, updating documents, and managing indexes. Each section in the file demonstrates practical use cases and syntax for working with MongoDB.

This file is not meant to be executed as a script but rather as a collection of examples to learn and practice MongoDB commands. You can copy and paste individual commands into a MongoDB shell (e.g., `mongosh`) to see how they work.

---

## Getting Started with MongoDB

### 1. Install MongoDB
- Download MongoDB Community Edition from the official website: [MongoDB Download](https://www.mongodb.com/try/download/community).
- Choose the archive file format for your operating system and extract it.

### 2. Run MongoDB
- Create a folder to store MongoDB data (e.g., `data`).
- Start the MongoDB server using the following command:
  ```bash
  ./bin/mongod --dbpath=path/to/data
  ```
- To stop the server, press `Ctrl + C`.

### 3. MongoDB Compass
- MongoDB Compass is a free GUI client for MongoDB.
- It supports terminal commands and provides an intuitive interface for managing databases.
- Download and install MongoDB Compass: [MongoDB Compass](https://www.mongodb.com/products/compass).

### 4. MongoDB Shell
- For terminal-based systems (e.g., Linux servers), use MongoDB Shell, a terminal-based client.
- Download MongoDB Shell: [MongoDB Shell](https://www.mongodb.com/products/shell).
- Connect to the database using the following command:
  ```bash
  ./bin/mongosh "mongodb://localhost:27017"
  ```

---

## MongoDB Basics

### Collections and Documents
- **Collection**: A group of MongoDB documents, similar to a table in relational databases.
- **Document**: A record in a collection, represented as a JSON-like object.

### Common MongoDB Commands

#### Create Collections
```javascript
// Create collections for customers, products, and orders
db.createCollection("customers")
db.createCollection("products")
db.createCollection("orders")
```

#### Insert Documents
```javascript
// Insert a single document into the customers collection
db.customers.insertOne({
    _id: "Nevin",
    name: "Nevin Williams",
})

// Insert multiple documents into the products collection
db.products.insertMany([
    {
        _id: "P001",
        name: "Laptop",
        price: new NumberLong("1200"),
    },
    {
        _id: "P002",
        name: "Smartphone",
        price: new NumberLong("800"),
    },
])
```

#### Query Documents
```javascript
// Find all documents in a collection
db.customers.find()

// Find a document by a specific field
db.customers.find({ _id: "Nevin" })

// Use comparison operators
db.products.find({ price: { $gt: new NumberLong("1000") } }) // $gt: greater than
```

#### Update Documents
```javascript
// Update a single document
db.products.updateOne(
    { _id: "P001" },
    { $set: { price: new NumberLong("1100") } }
)

// Update multiple documents
db.products.updateMany(
    {},
    { $set: { stock: new NumberInt("100") } }
)
```

#### Delete Documents
```javascript
// Delete a single document
db.products.deleteOne({ _id: "P006" })

// Delete multiple documents
db.products.deleteMany({ price: { $lt: new NumberLong("100") } })
```

---

## Practical Examples

### Logical Operators
```javascript
// Find products with a price between 500 and 1000
db.products.find({
    $and: [
        { price: { $gt: new NumberLong("500") } },
        { price: { $lt: new NumberLong("1000") } }
    ]
})

// Find products with a price of either 1200 or 300
db.products.find({
    $or: [
        { price: new NumberLong("1200") },
        { price: new NumberLong("300") }
    ]
})
```

### Array Operators
```javascript
// Add a ratings array to all products
db.products.updateMany({}, { $set: { ratings: [90, 85, 80] } })

// Remove the first element from the ratings array
db.products.updateMany(
    { _id: "P009" },
    { $pop: { ratings: -1 } }
)

// Add multiple ratings to the ratings array
db.products.updateMany(
    {},
    { $push: { ratings: { $each: [88, 92, 75] } } }
)
```

### Aggregation Framework
```javascript
// Group products by price and calculate the total count
db.products.aggregate([
    { $group: { _id: "$price", count: { $sum: 1 } } }
])
```

---

## Indexing in MongoDB
Indexes improve the efficiency of query operations. MongoDB supports various types of indexes:

### Single Field Index
```javascript
db.products.createIndex({ name: 1 }) // Create an ascending index on the name field
```

### Compound Index
```javascript
db.products.createIndex({ stock: 1, price: 1 }) // Create a compound index on stock and price fields
```

### Text Index
```javascript
db.products.createIndex({
    name: "text",
    product_description: "text",
    tags: "text",
}, {
    weights: {
        name: 10,
        product_description: 5,
        tags: 1,
    }
})
```

### Wildcard Index
```javascript
db.customers.createIndex({"customFields.$**": 1}) // Create a wildcard index on all fields under customFields
```

---

## User and Role Management

### Create Users
```javascript
db.createUser({
    user: "admin",
    pwd: "adminpassword",
    roles: [ "userAdminAnyDatabase", "readWriteAnyDatabase" ]
})
```

### Assign Roles
```javascript
db.createRole({
    role: "customReadRole",
    privileges: [
        {
            resource: { db: "belajar", collection: "sessions" },
            actions: [ "insert" ]
        }
    ],
    roles: [
        { role: "read", db: "belajar" }
    ]
})
```

---

## Backup and Restore

### Backup
```bash
mongodump --uri="mongodb://admin:adminpassword@localhost:27017/belajar?authSource=admin" --out=backup-dump
```

### Restore
```bash
mongorestore --uri="mongodb://admin:adminpassword@localhost:27017/belajar_restore?authSource=admin" --dir=backup-dump/belajar
```

---

## References
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- Practical examples derived from `mongodb.js` file.

---

Feel free to explore and modify the examples to suit your use case!
