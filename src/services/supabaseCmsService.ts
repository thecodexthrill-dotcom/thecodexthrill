import { createBrowserClient } from "@supabase/ssr";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://isgoypmebtoipfvtaflg.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_kLCXJ8LxO91ojL2mW35Pyw_m7_k3ssI";

export const supabase =
  typeof window !== "undefined"
    ? createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : createSupabaseJsClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const supabaseCmsService = {
  async fetchAllCmsData(): Promise<Record<string, any>> {
    try {
      const { data, error } = await supabase
        .from("cms_pages")
        .select("slug, content, title, updated_at");

      if (error || !data) {
        console.warn("[Supabase CMS] Anon fetch error:", error?.message);
        return {};
      }

      const result: Record<string, any> = {};
      for (const row of data) {
        if (!row.slug || !row.content) continue;
        try {
          result[row.slug] = typeof row.content === "string" ? JSON.parse(row.content) : row.content;
        } catch {
          result[row.slug] = row.content;
        }
      }
      return result;
    } catch (err) {
      console.error("[Supabase CMS] Network fetch error:", err);
      return {};
    }
  },

  async saveCmsDocument(slug: string, content: any, title?: string): Promise<boolean> {
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug,
          title: title || slug,
          content,
          status: "published",
        }),
      });

      return res.ok;
    } catch (e) {
      console.error("[Supabase CMS] Save error:", e);
      return false;
    }
  },

  subscribeToCmsChanges(onUpdate: (slug: string, data: any) => void) {
    try {
      const channel = supabase
        .channel("realtime:cms_pages")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "cms_pages" },
          (payload: any) => {
            const newRow = payload.new;
            if (newRow && newRow.slug) {
              try {
                const parsed = typeof newRow.content === "string" ? JSON.parse(newRow.content) : newRow.content;
                onUpdate(newRow.slug, parsed);
              } catch {
                onUpdate(newRow.slug, newRow.content);
              }
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch {
      return () => {};
    }
  },
};
