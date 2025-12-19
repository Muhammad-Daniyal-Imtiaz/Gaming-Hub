import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    // We are not protecting ANY routes by default in this MVP for the middleware directly
    // Instead we are maintaining session state.
    // HOWEVER, the user specifically asked for "Middleware protecting /dashboard/* routes"
    // So we will add that logic here.

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet: any[]) {
                    cookiesToSet.forEach(({ name, value, options }: any) =>
                        request.cookies.set(name, value)
                    )
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }: any) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // Do not run Supabase code on static files
    // (already handled by matcher but good to be safe)

    // IMPORTANT: You *must* return the supabaseResponse object as it is. If you're
    // creating a new Response object with NextResponse.redirect() standard
    // instructions, you must:
    // 1. Copy the request cookies to the new response headers
    // 2. Copy the supabase auth token to the new response headers

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (request.nextUrl.pathname.startsWith('/dashboard') && !user) {
        const url = request.nextUrl.clone()
        url.pathname = '/auth/signin'
        return NextResponse.redirect(url)
    }

    // If user is signed in and tries to access auth pages, redirect to dashboard
    if ((request.nextUrl.pathname.startsWith('/auth/signin') || request.nextUrl.pathname.startsWith('/auth/signup')) && user) {
        const url = request.nextUrl.clone()
        url.pathname = '/dashboard' // Redirect to dashboard
        return NextResponse.redirect(url)
    }

    return supabaseResponse
}
