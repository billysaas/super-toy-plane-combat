import { defineConfig, loadEnv, type Plugin } from "vite";

/**
 * In a solo-only build the multiplayer client is dead code, but Rollup still
 * emits the chunk discovered through the dynamic import. Drop it when nothing
 * references it so the published site does not ship Colyseus.
 */
function pruneMultiplayerChunk(): Plugin {
  return {
    name: "stpc-prune-multiplayer-chunk",
    apply: "build",
    generateBundle(_options, bundle) {
      const chunk = Object.entries(bundle).find(
        ([, output]) =>
          output.type === "chunk" && /[/\\]src[/\\]net[/\\]NetClient\.ts$/.test(output.facadeModuleId ?? ""),
      );
      if (!chunk) return;
      const [fileName] = chunk;
      // Rollup keeps the dynamic-import entry in chunk metadata even after the
      // call is tree-shaken, so check the emitted code for a real reference.
      const referenced = Object.values(bundle).some(
        (output) => output.type === "chunk" && output.fileName !== fileName && output.code.includes(fileName),
      );
      if (!referenced) delete bundle[fileName];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const multiplayerEnabled = env.VITE_MULTIPLAYER !== "false";
  return {
    plugins: multiplayerEnabled ? [] : [pruneMultiplayerChunk()],
    build: {
      target: "es2022",
      sourcemap: false,
      chunkSizeWarningLimit: 6000,
    },
    server: {
      port: 5173,
      host: true,
    },
  };
});
