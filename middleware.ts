import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const pathname = request.nextUrl.pathname;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return response;
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(
          cookiesToSet: {
            name: string;
            value: string;
            options?: any;
          }[]
        ) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(
            ({ name, value, options }) => {
              response.cookies.set(name, value, options);
            }
          );
        },
      },
    }
  );

  const publicRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/auth/callback",
  ];

  const protectedRoutes = [
    "/dashboard",
    "/assistant",
    "/onboarding",
    "/medical-library",
    "/medical-review",
    "/health-assessment",
    "/health-records",
    "/pregnancy",
  ];

  const isPublicRoute = publicRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  const isProtectedRoute = protectedRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  // Keep the public homepage accessible to everyone.
  if (pathname === "/") {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    return response;
  }

  // Public pages do not require authentication.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protect private workspace pages.
  if (!user && isProtectedRoute) {
    const loginUrl = request.nextUrl.clone();

    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname);

    return NextResponse.redirect(loginUrl);
  }

  // Allow authentication callback to complete.
  if (
    pathname === "/auth/callback" ||
    pathname.startsWith("/auth/callback/")
  ) {
    return response;
  }

  // Redirect authenticated users away from sign-in pages.
  if (user && isPublicRoute) {
    const destination = request.nextUrl.clone();

    destination.pathname = "/dashboard";
    destination.search = "";

    return NextResponse.redirect(destination);
  }

  if (user && isProtectedRoute) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("onboarding_completed")
      .eq("id", user.id)
      .maybeSingle();

    const completed =
      profile?.onboarding_completed === true;

    if (!completed && pathname !== "/onboarding") {
      const onboardingUrl = request.nextUrl.clone();

      onboardingUrl.pathname = "/onboarding";
      onboardingUrl.search = "";

      return NextResponse.redirect(onboardingUrl);
    }

    if (completed && pathname === "/onboarding") {
      const dashboardUrl = request.nextUrl.clone();

      dashboardUrl.pathname = "/dashboard";
      dashboardUrl.search = "";

      return NextResponse.redirect(dashboardUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};
