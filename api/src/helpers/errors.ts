import { GraphQLError } from "graphql";

export function badUserInput(message: string): never {
  throw new GraphQLError(message, {
    extensions: { code: "BAD_USER_INPUT" },
  });
}

export function notFound(message: string): never {
  throw new GraphQLError(message, {
    extensions: { code: "NOT_FOUND" },
  });
}

export function unauthenticated(message = "Sign in to continue."): never {
  throw new GraphQLError(message, {
    extensions: { code: "UNAUTHENTICATED" },
  });
}

export function conflict(message: string): never {
  throw new GraphQLError(message, {
    extensions: { code: "CONFLICT" },
  });
}

export function presentInternalError(error: unknown): never {
  console.error(error);
  throw new GraphQLError("The request could not be completed.", {
    extensions: { code: "INTERNAL_SERVER_ERROR" },
  });
}
