/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set to "false" to build a solo-only game without the multiplayer UI or client. */
  readonly VITE_MULTIPLAYER?: string;
  /** Absolute Colyseus server URL when the client is hosted separately. */
  readonly VITE_SERVER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
