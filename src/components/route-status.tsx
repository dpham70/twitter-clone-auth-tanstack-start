import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { Link, useRouter } from "@tanstack/react-router";
import MainLayout from "./main-layout";
import { Button } from "./ui/button";

function Spinner() {
  return (
    <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
  );
}

export function FullPageLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Spinner />
    </div>
  );
}

/** Only for routes under `_authed`: the layout's sidebar needs the user. */
export function PageLoading() {
  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    </MainLayout>
  );
}

export function RouteError() {
  const router = useRouter();
  const { reset } = useQueryErrorResetBoundary();

  function retry() {
    // Let failed queries fetch again, then rerun loaders and re-render.
    reset();
    router.invalidate();
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <Button onClick={retry}>Try again</Button>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">404 - Page not found</h1>
      <Link to="/" className="text-primary hover:underline">
        Go home
      </Link>
    </div>
  );
}
