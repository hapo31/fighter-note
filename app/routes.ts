import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("page1", "routes/page1.tsx"),
] satisfies RouteConfig;
