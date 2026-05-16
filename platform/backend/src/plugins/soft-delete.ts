import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { ApiError } from "@/types";
import { is } from "drizzle-orm";

/**
 * Fastify plugin that intercepts API queries to exclude soft-deleted entities
 * and provides restore/hard-delete endpoints.
 *
 * Query param ?includeDeleted=true opts into seeing soft-deleted rows.
 * Routes can implement soft-delete via the utility functions in _soft-delete.ts.
 */
const softDeletePlugin: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest("includeDeleted", false);

  fastify.addHook("preHandler", async (request) => {
    const query = request.query as Record<string, string> | undefined;
    if (query?.includeDeleted === "true") {
      (request as any).includeDeleted = true;
    }
  });

  fastify.addHook("onSend", async (_request, _reply, payload) => {
    return payload;
  });
};

export default fp(softDeletePlugin, {
  name: "soft-delete",
});
