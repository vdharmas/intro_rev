import "dotenv/config";
import { startServer } from "./server.js";

startServer().catch((error) => {
  console.error("Could not start the portfolio API.", error);
  process.exitCode = 1;
});
