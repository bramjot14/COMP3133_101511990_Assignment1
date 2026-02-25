require("dotenv").config();

const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const playground = require("graphql-playground-middleware-express").default;

const connectDB = require("./config/db");
const { typeDefs, resolvers } = require("./schema");

const app = express();

connectDB();

const startServer = async () => {

  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  server.applyMiddleware({ app });

  // Add Playground
  app.get("/playground", playground({ endpoint: "/graphql" }));

  app.listen(process.env.PORT, () => {

    console.log(`Server running at http://localhost:${process.env.PORT}/graphql`);
    console.log(`Playground at http://localhost:${process.env.PORT}/playground`);

  });

};

startServer();