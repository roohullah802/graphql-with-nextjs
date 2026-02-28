import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { userTypeDefs } from "../user/schema/user.schema";
import { resolvers } from "../user/resolvers/user.resolver";
const server = new ApolloServer({
  typeDefs: userTypeDefs,
  resolvers: resolvers,
});
const handler = startServerAndCreateNextHandler(server);

export { handler as GET, handler as POST };
