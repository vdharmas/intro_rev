import { createServer } from "node:http";
import cors from "cors";
import express from "express";
import { GraphQLError } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import { getEnvironment } from "./config/environment.js";
import { createContext, type AppContext } from "./context.js";
import { schema } from "./graphql.js";
import { prisma } from "./helpers/prisma.js";

export async function startServer() {
  const environment = getEnvironment();
  const app = express();
  const httpServer = createServer(app);

  app.get("/health", async (_request, response) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      response.status(200).json({ status: "ok" });
    } catch {
      response.status(503).json({ status: "database-unavailable" });
    }
  });

  app.all(
    "/graphql",
    cors<cors.CorsRequest>({
      origin: [environment.APP_ORIGIN, environment.CMS_ORIGIN],
      methods: ["POST", "OPTIONS"],
      allowedHeaders: ["content-type", "authorization"],
      maxAge: 3600,
    }),
    createHandler<AppContext>({
      schema,
      context: async (request) =>
        createContext({
          authorizationHeader: request.raw.headers.authorization,
        }),
      formatError: (error) => {
        if (error instanceof GraphQLError) {
          return new GraphQLError(error.message, {
            path: error.path,
            extensions: {
              code: error.extensions.code ?? "INTERNAL_SERVER_ERROR",
            },
          });
        }

        console.error(error);
        return new GraphQLError("The request could not be completed.", {
          extensions: { code: "INTERNAL_SERVER_ERROR" },
        });
      },
    }),
  );

  app.use(
    (
      error: unknown,
      _request: express.Request,
      response: express.Response,
      _next: express.NextFunction,
    ) => {
      console.error(error);

      if (error instanceof GraphQLError) {
        response.status(400).json({
          errors: [
            {
              message: error.message,
              extensions: { code: error.extensions.code },
            },
          ],
        });
        return;
      }

      response.status(500).json({ message: "Unexpected server error." });
    },
  );

  httpServer.listen(environment.PORT, () => {
    console.log(
      `Portfolio API listening at http://localhost:${environment.PORT}/graphql`,
    );
  });

  const cleanupTimer = setInterval(
    async () => {
      try {
        await prisma.adminSession.deleteMany({
          where: { expiresAt: { lte: new Date() } },
        });
        await prisma.previewGrant.deleteMany({
          where: { expiresAt: { lte: new Date() } },
        });
      } catch (error) {
        console.error("Session cleanup failed.", error);
      }
    },
    1000 * 60 * 30,
  );
  cleanupTimer.unref();

  return { httpServer };
}
