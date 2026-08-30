import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Injects the Meta Pixel ID into index.html at build time.
//
// The pixel snippet in index.html carries a `__META_PIXEL_ID__` token and
// self-disables unless that token is replaced by a valid ID. When
// VITE_META_PIXEL_ID is missing we additionally strip the <noscript> tracking
// pixel, which would otherwise fire a real request against an invalid ID.
const metaPixel = (pixelId?: string): Plugin => ({
  name: "meta-pixel-id",
  transformIndexHtml(html) {
    if (pixelId && /^[0-9]{15,16}$/.test(pixelId)) {
      return html.split("__META_PIXEL_ID__").join(pixelId);
    }
    if (pixelId) {
      console.warn(
        `[meta-pixel] VITE_META_PIXEL_ID="${pixelId}" is not a valid Pixel ID ` +
          `(expected 15-16 digits) — pixel disabled for this build.`,
      );
    }
    return html.replace(
      /\s*<noscript><img[^>]*facebook\.com\/tr[\s\S]*?<\/noscript>/,
      "",
    );
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      metaPixel(env.VITE_META_PIXEL_ID),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
