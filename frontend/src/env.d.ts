// src/env.d.ts

interface ImportMetaEnv {
  readonly NG_APP_URL_BASE: string;
  readonly NG_APP_URL_BASE_IMAGE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}