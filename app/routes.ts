import {
  index,
  layout,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  layout("layouts/app/AppLayout.tsx", [
    index("routes/home.tsx"),
    route("page1", "routes/page1.tsx"),
  ]),
] satisfies RouteConfig;
