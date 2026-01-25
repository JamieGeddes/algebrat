import Fastify from "fastify";
import type { HealthResponse } from "@shared/types";
import { problemRoutes } from "./routes/problems";

const fastify = Fastify({
  logger: true,
});

fastify.get<{ Reply: HealthResponse }>("/health", async () => {
  return {
    status: "ok",
    timestamp: Date.now(),
  };
});

// Register routes
fastify.register(problemRoutes);

const start = async () => {
  try {
    await fastify.listen({ port: 3136, host: "0.0.0.0" });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
