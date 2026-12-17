import { usePostLoginRedirect } from "@filedgr/web-core/auth";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Completes a sign-in that finished on someone else's page.
 *
 * Web3Auth's redirect uxMode brings the user back to a freshly booted app, so
 * the component that started the sign-in is gone along with whatever it was
 * going to do next. This sits above the routes for the whole app's lifetime and
 * finishes the job as soon as the session is confirmed (web-core's
 * usePostLoginRedirect; it also drops the destination of an abandoned sign-in).
 *
 * Renders nothing. It lives inside the router because it navigates.
 */
export const PostLoginRedirect = () => {
  const navigate = useNavigate();
  // `replace`, so Back returns to wherever sign-in started rather than to a
  // half-completed auth step the user can never usefully return to.
  usePostLoginRedirect(
    useCallback((to: string) => navigate(to, { replace: true }), [navigate]),
  );
  return null;
};
