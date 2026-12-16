if (
  import.meta.env.VITE_APP_BASE_URL &&
  import.meta.env.VITE_APP_DEMO !== "true"
) {
  void import("./backend");
} else {
  void import("./demo/entry");
}
