export const tasks = [
  {
    id: 1,
    title: 'Display all students',
    description: 'Retrieve every document from the students collection.',
    query: 'db.students.find()',
    operator: 'find',
  },
  {
    id: 2,
    title: "Update Ravi's status",
    description: "Set Ravi's status field to Completed.",
    query: `db.students.updateOne(
  { name: "Ravi" },
  { $set: { status: "Completed" } }
)`,
    operator: 'updateOne + $set',
  },
  {
    id: 3,
    title: 'Insert new student Deepak',
    description: 'Add a new student document named Deepak.',
    query: `db.students.insertOne({
  name: "Deepak",
  age: 22,
  course: "MERN Stack",
  status: "Active"
})`,
    operator: 'insertOne',
  },
  {
    id: 4,
    title: 'Delete student Meena',
    description: 'Remove the student document for Meena.',
    query: 'db.students.deleteOne({ name: "Meena" })',
    operator: 'deleteOne',
  },
  {
    id: 5,
    title: 'Age greater than 21',
    description: 'Find students older than 21 using the greater-than operator.',
    query: 'db.students.find({ age: { $gt: 21 } })',
    operator: '$gt',
  },
  {
    id: 6,
    title: 'Age less than 22',
    description: 'Find students younger than 22 using the less-than operator.',
    query: 'db.students.find({ age: { $lt: 22 } })',
    operator: '$lt',
  },
  {
    id: 7,
    title: 'Course MERN Stack or Python',
    description: 'Match students enrolled in either MERN Stack or Python.',
    query: 'db.students.find({ course: { $in: ["MERN Stack", "Python"] } })',
    operator: '$in',
  },
  {
    id: 8,
    title: 'Age > 20 AND MERN Stack',
    description: 'Combine two conditions with logical AND.',
    query: `db.students.find({
  $and: [
    { age: { $gt: 20 } },
    { course: "MERN Stack" }
  ]
})`,
    operator: '$and',
  },
  {
    id: 9,
    title: 'Course Java or Python',
    description: 'Match students in Java or Python using logical OR.',
    query: `db.students.find({
  $or: [
    { course: "Java" },
    { course: "Python" }
  ]
})`,
    operator: '$or',
  },
  {
    id: 10,
    title: 'Status field exists',
    description: 'Find documents where the status field is present.',
    query: 'db.students.find({ status: { $exists: true } })',
    operator: '$exists',
  },
]
