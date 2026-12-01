// MongoDB Basic Assignment — Tasks 1–6
// Start MongoDB, connect with mongosh, and run: mongosh < mongodb-basic-assignment.js
// WARNING: This script drops and recreates the company database for a clean run.

const companyDb = db.getSiblingDB("company");
companyDb.dropDatabase();

// Task 1: Local Setup and Data Creation
// After running mongosh interactively, use `show dbs` to verify the local connection.
// Selecting the database here creates it when the first document is inserted.
companyDb.employees.insertMany([
  {
    _id: "EMP001",
    name: "John",
    department: "Engineering",
    experience: 4,
    skills: ["Java", "Spring Boot"],
    active: true,
    address: { city: "Pune", country: "India" }
  },
  {
    _id: "EMP002",
    name: "Alice",
    department: "HR",
    experience: 3,
    skills: ["Recruitment", "Communication"],
    active: true,
    address: { city: "Mumbai", country: "India" }
  },
  {
    _id: "EMP003",
    name: "David",
    department: "Engineering",
    experience: 6,
    skills: ["Java", "MongoDB"],
    active: true,
    address: { city: "Bengaluru", country: "India" }
  },
  {
    _id: "EMP004",
    name: "Emma",
    department: "Finance",
    experience: 2,
    skills: ["Accounting", "Excel"],
    active: false,
    address: { city: "Pune", country: "India" }
  },
  {
    _id: "EMP005",
    name: "Robert",
    department: "Engineering",
    experience: 5,
    skills: ["Java", "Docker"],
    active: true,
    address: { city: "Delhi", country: "India" }
  }
]);

print("Task 1: Database, collection, and employee count");
printjson({
  database: companyDb.getName(),
  collections: companyDb.getCollectionNames(),
  employeeCount: companyDb.employees.countDocuments()
});

// Task 2: Read and Query Operations

// Task 2.1: Engineering employees, sorted by name.
print("Task 2.1: Engineering employees");
printjson(companyDb.employees.find(
  { department: "Engineering" },
  { _id: 1, name: 1, experience: 1 }
).sort({ name: 1 }).toArray());

// Task 2.2: Employees with at least five years of experience.
print("Task 2.2: Employees with at least 5 years of experience");
printjson(companyDb.employees.find(
  { experience: { $gte: 5 } },
  { _id: 0, name: 1, experience: 1 }
).sort({ experience: -1 }).toArray());

// Task 2.3: Employees living in Pune; project the nested city field.
print("Task 2.3: Employees in Pune");
printjson(companyDb.employees.find(
  { "address.city": "Pune" },
  { _id: 0, name: 1, "address.city": 1 }
).sort({ name: 1 }).toArray());

// Task 2.4: Employees with either MongoDB or Spring Boot in their skills.
print("Task 2.4: Employees with MongoDB or Spring Boot skills");
printjson(companyDb.employees.find(
  { skills: { $in: ["MongoDB", "Spring Boot"] } }
).sort({ name: 1 }).toArray());

// Task 2.5: Two most experienced employees.
print("Task 2.5: Top two employees by experience");
printjson(companyDb.employees.find(
  {},
  { _id: 0, name: 1, experience: 1 }
).sort({ experience: -1 }).limit(2).toArray());

// Task 3: Update Operations

// Task 3.1: Increase Alice's experience by one.
print("Task 3.1: Increase Alice's experience");
printjson(companyDb.employees.updateOne(
  { _id: "EMP002" },
  { $inc: { experience: 1 } }
));

// Task 3.2: Set Emma's active status to true.
print("Task 3.2: Set Emma's active status to true");
printjson(companyDb.employees.updateOne(
  { _id: "EMP004" },
  { $set: { active: true } }
));

// Task 3.3: Add MongoDB to Robert's skills and repeat to demonstrate uniqueness.
print("Task 3.3: Add MongoDB to Robert's skills (run twice to verify no duplicate)");
const robertFilter = { _id: "EMP005" };
const addMongoDbSkill = { $addToSet: { skills: "MongoDB" } };
printjson(companyDb.employees.updateOne(robertFilter, addMongoDbSkill));
printjson(companyDb.employees.updateOne(robertFilter, addMongoDbSkill));
printjson(companyDb.employees.findOne(
  robertFilter,
  { _id: 0, name: 1, skills: 1 }
));

// Task 4: Delete Operation
print("Task 4: Insert and delete the temporary employee");
companyDb.employees.insertOne({
  _id: "EMP999",
  name: "Temporary Employee",
  department: "Training",
  experience: 0
});
printjson(companyDb.employees.deleteOne({ _id: "EMP999" }));
printjson({
  deletedEmployee: companyDb.employees.findOne({ _id: "EMP999" }),
  remainingEmployeeCount: companyDb.employees.countDocuments()
});

// Task 5: Indexing
print("Task 5.1: Existing indexes");
printjson(companyDb.employees.getIndexes());

print("Task 5.2: Create ascending department index");
print(companyDb.employees.createIndex({ department: 1 }));

print("Task 5.3: Indexes after creation");
printjson(companyDb.employees.getIndexes());

// Task 6: Aggregation

// Task 6.1: Count employees in each department.
print("Task 6.1: Employee count per department");
printjson(companyDb.employees.aggregate([
  {
    $group: {
      _id: "$department",
      employeeCount: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
]).toArray());

// Task 6.2: Average experience by department.
print("Task 6.2: Average experience per department");
printjson(companyDb.employees.aggregate([
  {
    $group: {
      _id: "$department",
      averageExperience: { $avg: "$experience" }
    }
  },
  { $sort: { _id: 1 } }
]).toArray());

// Task 6.3: Two most experienced Engineering employees.
print("Task 6.3: Top two Engineering employees");
printjson(companyDb.employees.aggregate([
  { $match: { department: "Engineering" } },
  { $project: { _id: 0, name: 1, experience: 1 } },
  { $sort: { experience: -1 } },
  { $limit: 2 }
]).toArray());
