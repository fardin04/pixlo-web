import "server-only";
import { neon } from "@neondatabase/serverless";
import type { Package, Project, Service } from "./types";

// Neon over HTTP: no connection pool to manage on serverless. Use as sql`select ... where id = ${id}`.
export const sql = neon(process.env.DATABASE_URL!);

// Public pages read these. They are prerendered and refreshed by revalidatePath() when the admin saves.
export const getServices = async (all = false) =>
  (all ? await sql`select * from services order by sort, id` : await sql`select * from services where visible order by sort, id`) as Service[];

export const getPackages = async (all = false) =>
  (all ? await sql`select * from packages order by sort, id` : await sql`select * from packages where visible order by sort, id`) as Package[];

export const getProjects = async (all = false) =>
  (all ? await sql`select * from projects order by sort, id` : await sql`select * from projects where visible order by sort, id`) as Project[];

export async function getSetting<T extends object>(key: string): Promise<T> {
  const [row] = await sql`select value from settings where key = ${key}`;
  return (row?.value ?? {}) as T;
}
