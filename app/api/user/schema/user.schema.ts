export const userTypeDefs = `#graphql
type User{
    name: String!
    email: String!
    password: String!
}

type Query{
    getAllUsers: [User]
    getUserById(id: ID!): User
}

type Mutation{
    createUser(name: String!, email: String!, password: String!): User
    updateUser(name: String, email: String!, password: String): String
}

`;
