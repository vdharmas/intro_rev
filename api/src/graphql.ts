import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mergeTypeDefs } from "@graphql-tools/merge";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { resolvers } from "./resolvers/index.js";

function readGraphqlFiles(directoryPath: string): string[] {
  return readdirSync(directoryPath, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directoryPath, entry.name);

    if (entry.isDirectory()) {
      return readGraphqlFiles(entryPath);
    }

    return entry.name.endsWith(".graphql")
      ? [readFileSync(entryPath, "utf8")]
      : [];
  });
}

const modelDirectory = fileURLToPath(new URL("./model/", import.meta.url));
const typeDefs = mergeTypeDefs(readGraphqlFiles(modelDirectory));

export const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});
