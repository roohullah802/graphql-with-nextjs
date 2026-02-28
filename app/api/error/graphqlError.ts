import { GraphQLError } from "graphql";

export const throwGraphQlError = (
  message: string,
  code: string,
  status: number,
) => {
  throw new GraphQLError(message, {
    extensions: {
      code,
      status,
    },
  });
};
