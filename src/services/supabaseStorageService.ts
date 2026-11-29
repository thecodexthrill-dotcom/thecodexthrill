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

export const supabaseStorageService = {
  /**
   * Fetch all CMS pages from cloud in a single query
   */
  async fetchAllModulesFromCloud(): Promise<Record<string, any>> {
    try {
      // 1. Try Next.js API route first
      const res = await fetch("/api/cms", {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        if (json.pages) return json.pages;
      }
    } catch {
      // Fallback
    }

    try {
      // 2. Fallback to direct Supabase select (anon key has SELECT on cms_pages)
      const { data, error } = await supabase
        .from("cms_pages")
        .select("slug, content");

      if (!error && data) {
        const result: Record<string, any> = {};
        for (const item of data) {
          try {
            result[item.slug] = typeof item.content === "string" ? JSON.parse(item.content) : item.content;
          } catch {
            result[item.slug] = item.content;
          }
        }
        return result;
      }
    } catch (err) {
      console.warn("[Supabase Cloud Sync] Direct fetch fallback error:", err);
    }

    return {};
  },

  /**
   * Persist a module to Supabase Cloud
   */
  async saveModuleToCloud(slug: string, title: string, content: any): Promise<boolean> {
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ slug, title, content, status: "published" }),
      });

      if (res.ok) {
        return true;
      }
    } catch {
      // network fallback
    }

    return false;
  },

  /**
   * Subscribe to real-time changes on cms_pages so all devices stay synchronized
   */
  subscribeToCloudChanges(onUpdate: (slug: string, content: any) => void) {
    try {
      const channel = supabase
        .channel("public:cms_pages_realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "cms_pages" },
          (payload) => {
            const record = payload.new as any;
            if (record && record.slug && record.content) {
              try {
                const parsed = typeof record.content === "string" ? JSON.parse(record.content) : record.content;
                onUpdate(record.slug, parsed);
              } catch (e) {
                console.error("[Supabase Realtime] Parse error:", e);
              }
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } catch (err) {
      console.warn("[Supabase Realtime] Subscribe failed:", err);
      return () => {};
    }
  },
};
