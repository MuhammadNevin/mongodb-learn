// Create collections for customers, products, and orders
db.createCollection("customers")
db.createCollection("products")
db.createCollection("orders")

// Retrieve the names of all collections in the database
db.getCollectionNames()

// Find all documents in the customers collection
db.customers.find()

// Insert a single document into the customers collection
db.customers.insertOne({
    _id: "Nevin",
    name: "Nevin Williams",
})

db.customers.insertMany([
    {
        _id: "Alviona",
        name: "Alviona Smith",
    },
    {
        _id: "Anisa",
        name: "Anisa Johnson",
    },
    {
        _id: "JohnD",
        name: "John Doe",
    },
])

db.products.insertMany([
    {
        _id: "P001", // Unique identifier for the product
        name: "Laptop", // Name of the product
        price: new NumberLong("1200"), // Price of the product
    },
    {
        _id: "P002", // Unique identifier for the product
        name: "Smartphone", // Name of the product
        price: new NumberLong("800"), // Price of the product
    },
])

// Insert additional documents into the products collection
db.products.insertMany([
    {
        _id: "P003", // Unique identifier for the product
        name: "Tablet", // Name of the product
        price: new NumberLong("600"), // Price of the product
    },
    {
        _id: "P004", // Unique identifier for the product
        name: "Monitor", // Name of the product
        price: new NumberLong("300"), // Price of the product
    },
    {
        _id: "P005", // Unique identifier for the product
        name: "Keyboard", // Name of the product
        price: new NumberLong("100"), // Price of the product
    },
])

// Insert a single document into the orders collection
db.orders.insertOne({
    _id: new ObjectId(), // Automatically generated unique identifier for the order
    total: new NumberLong("2000"), // Total price of the order
    items: [
        {
            product_id: "P001", // Product ID of the item in the order
            price: new NumberLong("1200"), // Price of the item
            quantity: new NumberInt("1"), // Quantity of the item
        },
        {
            product_id: "P002", // Product ID of the item in the order
            price: new NumberLong("800"), // Price of the item
            quantity: new NumberInt("1"), // Quantity of the item
        },
    ]
})

// Query Examples

// Find a customer by their unique ID
db.customers.find({ _id: "Nevin" })

// Find a customer by their name
db.customers.find({ name: "Nevin Williams" })

// Find products with a price greater than 1000
db.products.find({ price: { $gt: new NumberLong("1000") } }) // $gt: greater than

// Find orders with a total price less than or equal to 2000
db.orders.find({ total: { $lte: new NumberLong("2000") } }) // $lte: less than or equal to

// Find orders that include a specific product ID in their items array
db.orders.find({ "items.product_id": "P001" })

// Find orders where the quantity of items is greater than or equal to 1
db.orders.find({ "items.quantity": { $gte: new NumberInt("1") } }) // $gte: greater than or equal to

// Find products where the price is not equal to 800
db.products.find({ "items.price": { $ne: new NumberLong("800") } }) // $ne: not equal

// Find customers whose name is in the specified array
db.customers.find({ name: { $in: ["Nevin Williams", "John Doe"] } }) // $in: in array

// Find products where the price is not in the specified array
db.products.find({ price: { $nin: [new NumberLong("800"), new NumberLong("1200")] } }) // $nin: not in array

// Find products with specific names and a price greater than 700
db.products.find({name: {$in: ["Laptop", "Tablet"]}, price: {$gt: new NumberLong("700")}})

// Logical operators

// Find products with a price between 500 and 1000
db.products.find({$and: [{price: {$gt: new NumberLong("500")}}, {price: {$lt: new NumberLong("1000")}}]})

// Find products with a price of either 1200 or 300
db.products.find({$or: [{price: new NumberLong("1200")}, {price: new NumberLong("300")}]})

// Find products with a price not equal to 1200 or 800
db.products.find({$nor: [{price: new NumberLong("1200")}, {price: new NumberLong("800")}]})
// not
db.products.find({price: {$not: {$gt: new NumberLong("800")}}})
// exists
db.products.find({description: {$exists: true}})
db.products.find({description: {$exists: false}})
// type
db.products.find({price: {$type: "long"}})
db.products.find({name: {$type: "string"}})
// Evaluation Operators
// regex
db.customers.find({name: {$regex: /^A/}}) // names starting with 'A'
db.customers.find({name: {$regex: /son$/}}) // names ending with 'son'
db.customers.find({name: {$regex: /i/}}) // names containing 'i'
// $expr
db.products.find({$expr: {$gt: ["$price", new NumberLong("500")]}})
db.products.find({$expr: {$eq: ["$name", "Laptop"]}})
// $jsonSchema
db.products.find({
    $jsonSchema: {
        required: ["name", "price"],
        properties: {
            name: {
                type: "string"
            },
            price: {
                bsonType: "long",
            }
        }
    }
})
// $where
db.products.find({
    $where: "this.price > 500 && this.price < 1000"
})
db.customers.find({
    $where: function() {
        return this.name.length > 10
    }   
})
// $text Operator
db.customers.createIndex({name: "text"})
db.customers.find({$text: {$search: "Nevin"}})
db.customers.find({$text: {$search: "Smith"}})

db.products.insertMany([
    {
        _id: "P006",
        name: "PS 5",
        price: new NumberLong("500"),
        description: "PlayStation 5 Gaming Console",
        tags: ["gaming", "console", "entertainment"],
    },
    {
        _id: "P007",
        name: "Xbox Series X",
        price: new NumberLong("500"),
        description: "Xbox Series X Gaming Console",
        tags: ["gaming", "console", "entertainment"],
    },
    {
        _id: "P008",
        name: "Skyworth 55U4",
        price: new NumberLong("700"),
        description: "Skyworth 55-inch 4K UHD Smart TV",
        tags: ["tv", "entertainment", "4k"],
    },
    {
        _id: "P009",
        name: "Fantech Mouse X7",
        price: new NumberLong("50"),
        description: "Fantech X7 Wired Gaming Mouse",
        tags: ["gaming", "accessory", "mouse"],
    },
])

db.products.insertMany([
    {
        _id: "P010",
        name: "Logitech Keyboard K120",
        price: new NumberLong("30"),
        description: "Logitech K120 Wired Keyboard",
        tags: ["keyboard", "computer"],
    },
    {
        _id: "P011",
        name: "Headphones HD 450",
        price: new NumberLong("80"),
        description: "HD 450 Over-Ear Headphones",
        tags: ["audio", "accessory"],
    },
])

// Array Operators
// $all, is used to find documents where the array contains all the specified elements
db.products.find({tags: {$all: ["gaming", "console"]}})
// $elemMatch, is used to find documents where at least one element in the array matches all the specified criteria
db.products.find({tags: {$elemMatch: {$eq: "entertainment"}}})
db.products.find({tags: {$elemMatch: {$in: ["4k", "accessory"]}}})
db.products.find({tags: {$elemMatch: {$regex: /^g/}}}) // tags starting with 'g'
// $size, is used to find documents where the array has a specific number of elements
db.products.find({tags: {$size: 3}})
db.products.find({tags: {$size: 2}})

// Projection Operator
// Include only the name and price fields in the result
db.products.find({}, {name: 1, price: 1, _id: 0})
// Exclude the description field from the result
db.products.find({}, {description: 0})
// Include the name field and exclude the _id field in the result
db.products.find({}, {name: 1, _id: 0})
// Operators
// $slice, to limit the number of elements returned from an array field
db.products.find({}, {tags: {$slice: 2}})
db.products.find({}, {tags: {$slice: -1}}) // last element
db.products.find({}, {tags: {$slice: [1, 2]}}) // start from index 1, return 2 elements
// $elemMatch, to return only the first matching element from an array field
db.products.find({}, {tags: {$elemMatch: {$regex: /^c/}}}) // first tag starting with 'c'
db.products.find({}, {tags: {$elemMatch: {$in: ["gaming", "4k"]}}}) // first tag matching either 'gaming' or '4k'
// $ operator, to return the first matching element from an array based on a query condition
db.products.find({tags: {$exists: true}}, {name: 1, "tags.$": 1}) // first tag in the tags array
// $meta, to include text search relevance score in the result
db.customers.find({$text: {$search: "gaming"}}, {score: {$meta: "textScore"}}).sort({score: {$meta: "textScore"}})

// Query Modifier
// sort, to sort the results by price in ascending order
db.products.find().sort({price: 1})
// sort, to sort the results by price in descending order
db.products.find().sort({price: -1})
// limit, to limit the number of results returned to 3
db.products.find().limit(3)
// skip, to skip the first 2 results
db.products.find().skip(2)
// count, to count the number of documents returned by the query
db.products.find().count()
// combination of sort, skip, and limit
db.products.find().sort({price: -1}).skip(1).limit(2)
// count, to count the number of documents in the products collection
db.products.countDocuments()
// distinct, to find all unique prices in the products collection
db.products.distinct("price")

// Update Document
// Update the price of the product with _id "P001"
db.products.updateOne(
    { _id: "P001" }, // Filter to find the document
    { $set: { price: new NumberLong("1100") } } // Update operation to set a new price
)
// Check the updated document
db.products.find({ _id: "P001" })
// Update multiple documents to add a new field "stock" with a default value
db.products.updateMany(
    {}, // Filter to select all documents
    { $set: { stock: new NumberInt("100") } } // Update operation to add the stock field
)
// Check the updated documents
db.products.find({}, { _id: 1, stock: 1 })
// Increment the stock of the product with _id "P002" by 50
db.products.updateOne(
    { _id: "P002" }, // Filter to find the document
    { $inc: { stock: new NumberInt("50") } } // Update operation to increment the stock
)
// Check the updated document
db.products.find({ _id: "P002" }, { _id: 1, stock: 1 })
// replaceOne, to replace the entire document for the product with _id "P003"
db.products.replaceOne(
    { _id: "P003" }, // Filter to find the document
    {
        _id: "P003",
        name: "Updated Tablet",
        price: new NumberLong("650"),
        stock: new NumberInt("150"),
        product_description: "Updated description for Tablet",  
    } // New document to replace the existing one
)
// Check the replaced document
db.products.find({ _id: "P003" })
// Rename the field "description" to "product_description" in all documents
db.products.updateMany(
    {}, // Filter to select all documents
    { $rename: { description: "product_description" } } // Update operation to rename the field
)
// Check the updated documents
db.products.find({}, { _id: 1, product_description: 1 })
// Remove the field "tags" from all documents
db.products.updateMany(
    {}, // Filter to select all documents
    { $unset: { tags: "" } } // Update operation to remove the tags field
)
// Check the updated documents
db.products.find({}, { _id: 1, tags: 1 })


// Delete Documents
// Delete a single document from the products collection
db.products.deleteOne({ _id: "P006" }) // Filter to find the document to delete
// Check the remaining documents
db.products.find()
// Delete multiple documents from the products collection
db.products.deleteMany({ price: { $lt: new NumberLong("100") } }) // Filter to find documents with price less than 100
// Check the remaining documents
db.products.find()  
// Drop Collections
// Drop the orders collection
db.orders.drop()
// Verify the collection has been dropped
db.getCollectionNames()
// Drop the customers collection
db.customers.drop()
// Verify the collection has been dropped
db.getCollectionNames()

// Array Update Operator
// Add a new tag to the product with _id "P007"
db.products.updateOne(
    { _id: "P007" }, // Filter to find the document
    { $push: { tags: "new-arrival" } } // Update operation to add a new tag
)
db.products.find({ _id: "P007" })

db.products.updateMany({}, {$set: {ratings: [90, 85, 80]}}) // Add ratings array to all products
db.products.updateMany({ratings: 90}, {$set: {"ratings.$": 95}}) // Update first occurrence of rating 90 to 95
// update all to 100
db.products.updateMany({}, {$set: {"ratings.$[]": 100}})

// update element or array based on condition
db.products.updateMany(
    {},
    { $set: { "ratings.$[elem]": 100 } },
    { arrayFilters: [ { "elem": { $lt: 90 } } ] }
)

// Update element of array with given index
db.products.updateMany(
    {},
    { $set: { "ratings.0": 98, "ratings.2": 85 } } // Update the first element (index 0) of the ratings array to 98 and the third element (index 2) to 85
)

// $AddToSet, to add a tag only if it doesn't already exist in the tags array
db.products.updateOne(
    { _id: "P008" }, // Filter to find the document
    { $addToSet: { tags: "smart-tv" } } // Update operation to add the tag if it doesn't exist
)
db.products.find({ _id: "P008" })

db.products.updateOne(
    {}, // Filter to find the document
    { $addToSet: { ratings: 90 } } // Update operation to add the tag if it doesn't exist
)

// $pop, to remove the first element from the ratings array
db.products.updateMany(
    {_id: "P009"}, // Filter to find the document
    { $pop: { ratings: -1 } } // Update operation to remove the first element
)
// Update operation to remove the last element
db.products.updateMany(
    {_id: "P001"}, // Filter to find the document
    { $pop: { ratings: 1 } } // Update operation to remove the last element
)
db.products.find({ _id: "P001" })

db.products.find({ _id: "P009" })

// Add 90 to field ratings array
db.products.updateMany(
    {}, // Filter to find the document
    { $push: { ratings: 90 } } // Update operation to add 90 to the ratings array
)

// $pull, to remove all occurrences of the value >= 80 from the ratings array
db.products.updateMany(
    {}, // Filter to find the document
    { $pull: { ratings: { $gte: 80 } } } // Update operation to remove all occurrences of ratings greater than or equal to 80
)
db.products.find()

// $push 
// Add multiple ratings to the ratings array
db.products.updateMany(
    {}, // Filter to find the document
    { $push: { ratings: { $each: [88, 92, 75] } } } // Update operation to add multiple ratings. $each is used to specify multiple values to add to the array
)
db.products.find()

// $pullAll, to remove multiple specific values from the ratings array
db.products.updateMany(
    {}, // Filter to find the document
    { $pullAll: { ratings: [75, 88] } } // Update operation to remove all occurrences of 75 and 88 from the ratings array
)
db.products.find()

// Array Update Operator Modifier
// $position, to add a new rating at the beginning of the ratings array
db.products.updateMany(
    {}, // Filter to find the document
    { $push: { ratings: { $each: [100], $position: 0 } } } // Update operation to add 100 at the beginning of the ratings array
)
db.products.find()

// $slice, to limit the size of the ratings array to the first 3 elements after adding a new rating
db.products.updateMany(
    {}, // Filter to find the document
    { $push: { ratings: { $each: [88, 77, 65], $slice: 5 } } } // Update operation to add 85 and then limit the array to the first 3 elements
)
db.products.find()

// $sort, to sort the ratings array in descending order after adding new ratings
db.products.updateMany(
    {}, // Filter to find the document
    { $push: { ratings: { $each: [95, 85, 75], $sort: -1 } } } // Update operation to add new ratings and sort the array in descending order
)
db.products.find()

// Delete Document
// Delete Document Function
db.customers.insertOne({
    _id: "TempCustomer",
    name: "Temporary Customer",
})
// Verify the document has been inserted
db.customers.find({ _id: "TempCustomer" })

// deleteOne(query)
db.customers.deleteOne({ _id: "TempCustomer" })
// Verify the document has been deleted
db.customers.find({ _id: "TempCustomer" })

db.customers.insertMany([
    {
        _id: "TempCustomer1",
        name: "Temporary Customer 1",
    },
    {
        _id: "TempCustomer2",
        name: "Temporary Customer 2",
    },
])

// Verify the documents have been inserted
db.customers.find({ _id: { $regex: /^TempCustomer/ } })
// deleteMany(query)
db.customers.deleteMany({ _id: { $regex: /^TempCustomer/ } })
// Verify the documents have been deleted
db.customers.find({ _id: { $regex: /^TempCustomer/ } })

// Bulk Write Operations
db.customers.bulkWrite([
    {
        insertOne: {
            document: {
                _id: "BulkCustomer1",
                name: "Bulk Customer 1",
            }
        }
    },
    {
        insertOne: {
            document: {
                _id: "BulkCustomer2",
                name: "Bulk Customer 2",
            }
        }
    },
    {
        updateMany: {
            filter: { name: { $regex: /^Bulk Customer/ } },
            update: { $set: { status: "active" } }
        }
    },
])

// Verify the bulk write operations
db.customers.find()

// Indexes
// Function Keterangan
// db.<collection>.createIndex() Membuat index di collection
// db.<collection>.getIndexes() Melihat semua index di collection
// db.<collection>.dropIndex() Menghapus index di collection
// Single Field Index
db.products.createIndex({ name: 1 }) // Create an ascending index on the category field
db.products.getIndexes() // View all indexes in the products collection
db.products.dropIndex({ category: 1 }) // Drop the index on the category field
// Compound Index
db.products.find({name: "Keyboard"})
db.products.find({name: "Keyboard"}).explain()
db.products.find({name: "Keyboard"}).sort({price: 1}).explain()

db.products.find({tags: "gaming"})
db.products.find({tags: "gaming"}).explain()

// Compound Indexes
db.products.createIndex({ stock: 1, price: 1 }) // Create a compound index on stock and price fields
db.products.find({stock: 100, price: new NumberLong("100")})
db.products.find({stock: 100, price: new NumberLong("100")}).explain()

db.products.find({price: new NumberLong("30"), product_description: /Keyboard/})
db.products.find({price: new NumberLong("30"), product_description: /Keyboard/}).explain()

// Index Strategy
db.products.find({price: new NumberLong("30")})
db.products.find({price: new NumberLong("30")}).explain()
db.products.find({stock: 100})
db.products.find({stock: 100}).explain()

// Text Indexes
db.products.createIndex({
    name: "text",
    product_description: "text",
    tags: "text",
}, {
    weight: {
        name: 10,
        product_description: 5,
        tags: 1,
    } 
})

db.products.find({ $text: { $search: "gaming console" }}) // basic text search, OR
db.products.find({ $text: { $search: "gaming console" }}).explain()

db.products.find({ $text: { $search: "\"Gaming Console\"" }}) // exact phrase search
db.products.find({ $text: { $search: "\"Gaming Console\"" }}).explain()

db.products.find({ $text: { $search: "gaming -console" }}) // exclude term
db.products.find({ $text: { $search: "gaming -console" }}).explain()

db.products.find({ $text: { $search: '"gaming console"' }}) // phrase search, case sensitive, AND
db.products.find({ $text: { $search: '"gaming console"' }}).explain()

// $meta Operator
db.products.find({ $text: { $search: "gaming console" }}, { searchscore: { $meta: "textScore" }})

// Wildcard Indexes
db.customers.createIndex({"customFields.$**": 1}) // Create a wildcard index on all fields under customFields
db.products.getIndexes()

// Insert many customers with customFields
db.customers.insertMany([
    {
        _id: "Jokowi",
        name: "Joko Widodo",
        customFields: {
            ijazah: "S1",
            pekerjaan: "Presiden",
        }
    },
    {
        _id: "Prabowo",
        name: "Prabowo Subianto",
        customFields: {
            peliharaan: "Kucing",
            hobi: "Berkuda",
        }
    },
    {
        _id: "Anies",
        name: "Anies Baswedan",
        customFields: {
            kampus: "UGM",
            jabatan: "Menteri",
        }
    }
])

db.customers.find({ "customFields.pekerjaan": "Presiden" })
db.customers.find({ "customFields.pekerjaan": "Presiden" }).explain()
db.customers.find({ "customFields.hobi": "Berkuda" })
db.customers.find({ "customFields.kampus": "UGM" })
// Don't make too many wildcard indexes, because it will slow down write operations, index need store in disk too, and use more memory. So use it wisely. Better to use single field or compound indexes if possible. 

// Index Properties
// TTL Index. Automatically delete documents after a certain period.
db.createCollection("sessions")
db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 10 }) // Documents will expire 10 seconds after the time specified in the createdAt field
// Insert a session document
db.sessions.insertOne({
    _id: 1,
    userId: "SessionUser1",
    createdAt: new Date(), // Current date and time
})

// Unique Index
db.customers.createIndex({ email: 1 }, { unique: true, sparse: true }) // Create a unique index on the email field

// Insert a customer with a unique email
db.customers.updateOne(
    { _id: "Nevin" },
    { $set: { email: "nevin.muhammad@gmail.com" } }
)

// This will cause an error because the email must be unique
db.customers.updateOne(
    { _id: "Alviona" },
    { $set: { email: "nevin.muhammad@gmail.com" } }
)

// Case Insensitive Index
db.customers.createIndex({ name: 1 }, { collation: { locale: "en", strength: 2 } }) // Create a case insensitive index on the name field because strength is 2. It means case insensitive but diacritic sensitive. If strength is 1, it means case insensitive and diacritic insensitive. If strength is 3, it means case sensitive and diacritic sensitive.

db.customers.find({name: "nevin williams"}) // still find "Nevin Williams" because of case insensitive index
db.customers.find({name: "nevin williams"}).collation({ locale: "en", strength: 2 }) // specify collation in query too

// Partial Index
db.products.createIndex({
    price: 1
}, {
    partialFilterExpression: { stock: { $gt: new NumberInt("0") } } // Index only documents where stock is greater than 0
})

db.products.find({ price: { $gt: new NumberLong("500") }, stock: { $gt: new NumberInt("0") } })
db.products.find({ price: { $gt: new NumberLong("500") }, stock: { $gt: new NumberInt("0") } }).explain()
db.products.find({ price: 500}).explain()

// User Admin
// use admin

db.createUser({
    user: "admin",
    pwd: "adminpassword",
    roles: [ "userAdminAnyDatabase", "readWriteAnyDatabase" ]
})

// ./bin/mongosh “mongodb://admin:adminpassword@localhost:27017/belajar?authSource=admin”

// User Function
// user read specific database
db.createUser({
    user: "appuser",
    pwd: "apppassword",
    roles: [ { role: "read", db: "test" } ]
})
// ./bin/mongosh “mongodb://appuser:apppassword@localhost:27017/test?authSource=admin”
db.createUser({
    user: "appuser2",
    pwd: "apppassword2",
    roles: [ { role: "readWrite", db: "test" } ]
})
// ./bin/mongosh “mongodb://appuser2:apppassword2@localhost:27017/test?authSource=admin”

// insert should work
db.sample.insertOne({ _id: 1, name: "Sample Data" })

// change user password
db.changeUserPassword("appuser2", "newapppassword2")
// ./bin/mongosh “mongodb://appuser2:newapppassword2@localhost:27017/test?authSource=admin”

// update user roles
db.updateUser("appuser2", {
    roles: [ { role: "read", db: "test" } ]
})
// now should not be able to insert
db.sample.insertOne({ _id: 2, name: "Another Sample Data" })

// reset user roles to readWrite
db.updateUser("appuser2", {
    roles: [ { role: "readWrite", db: "test" } ]
})

// Role Function
db.createRole({
    role: "customReadRole",
    privileges: [
        {
            resource: { db: "belajar", collection: "sessions" }, // empty collection means all collections in the database
            actions: [ "insert" ] // allowed actions on the resource
        }
    ],
    roles: [
        { role: "read", db: "belajar" } // inherit read role on belajar database
    ]
})

db.getRoles({ showPrivileges: true })

db.createUser({
    user: "customRoleUser",
    pwd: "customrolepassword",
    roles: [ "customReadRole" ]
})
// ./bin/mongosh “mongodb://customRoleUser:customrolepassword@localhost:27017/belajar?authSource=admin”
db.sessions.find() // should be able to read customers collection
db.customers.find() // should be able to read customers collection
db.customers.insertOne({
    _id: "ShouldFail",
    name: "Should Fail",
}) // should fail because no insert privilege on customers collection
db.sessions.insertOne({
    _id: 2,
    userId: "SessionUser2",
    createdAt: new Date(),
}) // should be able to insert into sessions collection
// cleanup

// Backup with mongodump
// ./bin/mongodump --uri="mongodb://admin:adminpassword@localhost:27017/belajar?authSource=admin" --out=backup-dump

// mongoexport
// ./bin/mongoexport --uri="mongodb://admin:adminpassword@localhost:27017/belajar?authSource=admin" --collection=customers --out=customers.json

// Restore with mongorestore
// ./bin/mongorestore --uri="mongodb://admin:adminpassword@localhost:27017/belajar_restore?authSource=admin" --dir=backup-dump/belajar

// mongoimport
// ./bin/mongoimport --uri="mongodb://admin:adminpassword@localhost:27017/belajar_import?authSource=admin" --collection=customers --file=customers.json