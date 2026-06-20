import { Suspense } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { routeConfig } from "../lib/data";
import { useAuth } from "@/features/AdminAuth";
import { Loader } from "@/shared/ui/Loader";
import { getRouteAuth, getRouteMain } from "@/shared/lib";

export const AppRouter = () => {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  const renderRouteElement = (route) => {
    if (route.authOnly && !isLoggedIn) {
      return (
        <Navigate
          to={getRouteAuth()}
          state={{ from: location }}
          replace
        />
      );
    }

    return route.page;
  };

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {Object.values(routeConfig).map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={renderRouteElement(route)}
          />
        ))}

        <Route path="*" element={<Navigate to={getRouteMain()} replace />} />
      </Routes>
    </Suspense>
  );
};