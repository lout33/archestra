import { sql, type SQL } from "drizzle-orm";
import { timestamp } from "drizzle-orm/pg-core";

export const DELETED_AT_COLUMN = {
  deletedAt: timestamp("deleted_at", { mode: "date" }),
} as const;

export function notDeleted(): SQL {
  return sql`deleted_at IS NULL`;
}

export function softDelete(): { deletedAt: Date } {
  return { deletedAt: new Date() };
}

export function toOptionalDeletedAt(tableAlias?: string) {
  const prefix = tableAlias ? `${tableAlias}.` : "";
  return {
    deletedAt: timestamp(`${prefix}deleted_at`, { mode: "date" }),
  } as const;
}
