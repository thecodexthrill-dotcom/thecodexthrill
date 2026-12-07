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

export interface CloudSaveResult {
  ok: boolean;
  error?: string;
}

export const supabaseStorageService = {
  /**
   * Fetch all permitted CMS modules from cloud in a single query
   */
  async fetchAllModulesFromCloud(): Promise<Record<string, any>> {
    try {
      const res = await fetch("/api/cms", {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        if (json.pages) return json.pages;
      }
    } catch {
      // Fallback to direct anon SELECT for published public CMS rows
    }

    try {
      const { data, error } = await supabase
        .from("cms_pages")
        .select("slug, content")
        .eq("status", "published");

      if (!error && data) {
        const result: Record<string, any> = {};
        for (const item of data) {
          try {
            result[item.slug] =
              typeof item.content === "string"
                ? JSON.parse(item.content)
                : item.content;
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
   * Persist a module to Supabase Cloud (requires Super Admin + AAL2 on server)
   */
  async saveModuleToCloud(
    slug: string,
    title: string,
    content: any,
  ): Promise<CloudSaveResult> {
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
        return { ok: true };
      }

      const payload = await res.json().catch(() => ({}));
      return {
        ok: false,
        error:
          typeof payload?.error === "string"
            ? payload.error
            : `Cloud save failed (HTTP ${res.status}).`,
      };
    } catch (err: unknown) {
      return {
        ok: false,
        error:
          err instanceof Error ? err.message : "Network error while saving to Supabase.",
      };
    }
  },

  /**
   * Subscribe to real-time changes across cms_pages and relational CMS tables so all devices stay synchronized
   */
  subscribeToCloudChanges(
    onUpdate: (slug: string, content: any) => void,
    onRelationalChange?: () => void,
  ) {
    try {
      const channelName = `public:cms_pages_realtime:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
      const channel = supabase
        .channel(channelName)
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "cms_pages" },
          (payload) => {
            const record = payload.new as any;
            if (record && record.slug && record.content) {
              try {
                const parsed =
                  typeof record.content === "string"
                    ? JSON.parse(record.content)
                    : record.content;
                onUpdate(record.slug, parsed);
              } catch (e) {
                console.error("[Supabase Realtime] Parse error:", e);
              }
            }
          },
        );

      if (onRelationalChange) {
        for (const tableName of [
          "cms_hero_slides",
          "cms_site_settings",
          "cms_services",
          "cms_case_studies",
          "cms_tech_stack",
          "cms_process_steps",
          "cms_faqs",
          "cms_industries",
        ]) {
          channel.on(
            "postgres_changes",
            { event: "*", schema: "public", table: tableName },
            () => {
              onRelationalChange();
            },
          );
        }
      }

      channel.subscribe();

      return () => {
        void supabase.removeChannel(channel);
      };
    } catch (err) {
      console.warn("[Supabase Realtime] Subscribe failed:", err);
      return () => {};
    }
  },
};
