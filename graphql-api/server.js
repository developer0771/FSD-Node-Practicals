const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");
const fs = require("fs");
const path = require("path");

const app = express();
const file = path.join(__dirname, "index.html");

app.get("/", (req, res) => {
  fs.readFile(file, "utf8", (err, html) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Could not load the page.");
    }
    res.type("html").send(html);
  });
});

// The schema defines the fields clients can request.
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }
`);

const students = [
  { id: "1", name: "Aditi", branch: "CSE" },
  { id: "2", name: "Rohan", branch: "IT" }
];

// Each resolver supplies the data for one query field.
const rootValue = {
  hello: () => "Hello, GraphQL!",
  students: () => students,
  student: ({ id }) => students.find(student => student.id === id) || null
};

app.use("/graphql", graphqlHTTP({ schema, rootValue, graphiql: true }));

app.listen(4000, "localhost", () => {
  console.log("Open http://localhost:4000/graphql");
});
