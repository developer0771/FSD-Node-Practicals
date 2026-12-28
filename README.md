# FSD Node.js practicals

Run an Express server that reads HTML with Node’s fs module and a GraphQL API that queries two sample student records.

Open the repository folder in VS Code. Use Node.js 18 or later with npm.

## Windows

With VS Code open, double-click Run-Both.cmd in File Explorer. It opens the source files in the most recent VS Code window if the code command is available. It installs packages on first use and runs both servers in one terminal. Keep that terminal open.

## VS Code terminal

From the repository root, run these commands if you prefer to start the servers manually.

```sh
npm ci
npm start
```

Use one startup method at a time. Press Ctrl+C to stop both servers.

## Try the two programs

### Express HTML page

Visit http://localhost:3000/ to see the HTML read by fs.readFile in express-fs/server.js. Edit express-fs/index.html and refresh the page to see your changes.

![Express displays Hello from Express! and confirms that Node.js read the HTML file using fs.](screenshots/Express.jpg)

### GraphQL student API

Visit http://localhost:4000/ and click **Run query**. The page sends the query to http://localhost:4000/graphql. Open that endpoint in a browser for GraphiQL, which loads its editor over the internet. The home page also works offline after installation.

![The default GraphQL query returns Aditi, a CSE student, for student ID 1.](screenshots/GraphQL.jpg)

Try this query to list the sample student records from graphql-api/server.js.

```graphql
{
  students { id name branch }
}
```

To run either practical alone after installation, use npm run html or npm run graphql. The GraphQL example uses express-graphql with GraphQL 15. A deprecation warning for express-graphql is expected during installation.
