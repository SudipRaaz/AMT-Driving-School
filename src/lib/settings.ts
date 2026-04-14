import { prisma } from "@/lib/prisma";
import { cache } from "react";

export const getSettings = cache(async () => {
  try {
    const rows = await prisma.setting.findMany();
    const map: Record<string, string> = {};
    for (const r of rows) map[r.key] = r.value;
    return map;
  } catch {
    return {} as Record<string, string>;
  }
});

export async function getSetting(key: string, fallback = "") {
  try {
    const s = await prisma.setting.findUnique({ where: { key } });
    return s?.value ?? fallback;
  } catch {
    return fallback;
  }
}

export async function upsertSetting(key: string, value: string) {
  try {
    return await prisma.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  } catch (e) {
    console.error("upsertSetting", e);
    throw e;
  }
}
