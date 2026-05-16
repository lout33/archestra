import { describe, it, expect, vi, beforeEach } from "vitest";
import { notDeleted, softDelete, DELETED_AT_COLUMN } from "@/database/schemas/_soft-delete";

describe("soft-delete utilities", () => {
  describe("DELETED_AT_COLUMN", () => {
    it("exports a deletedAt timestamp column config", () => {
      expect(DELETED_AT_COLUMN).toHaveProperty("deletedAt");
    });
  });

  describe("notDeleted", () => {
    it("returns SQL expression for filtering non-deleted rows", () => {
      const result = notDeleted();
      expect(result).toBeDefined();
    });
  });

  describe("softDelete", () => {
    it("returns a deletedAt Date set to now", () => {
      const result = softDelete();
      expect(result.deletedAt).toBeInstanceOf(Date);
      const diff = Date.now() - result.deletedAt.getTime();
      expect(diff).toBeLessThan(1000);
    });
  });

  describe("imports", () => {
    it("can import from the _soft-delete module", async () => {
      const mod = await import("@/database/schemas/_soft-delete");
      expect(mod.notDeleted).toBeDefined();
      expect(mod.softDelete).toBeDefined();
      expect(mod.DELETED_AT_COLUMN).toBeDefined();
    });
  });
});
