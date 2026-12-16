///<reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
/// <reference types="vite/client" />
declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/pagination";
