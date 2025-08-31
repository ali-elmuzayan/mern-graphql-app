import {buildSchema} from 'graphql'; 

export const schema = buildSchema(`
    type Query {
        hello: String
        user(id: ID!): User
        users: [User]
    }
    type User {
        id: ID!
        name: String! 
        email: String!
        age: Int
    }

    type Mutations {
        createUser(name: String!, email: String!, age: Int): User
        updateUser(id: ID!, name: String!, email: String!, age: Int): User
        deleteUser(id: ID!): Boolean
    }
    `)