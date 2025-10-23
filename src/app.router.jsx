import { createBrowserRouter, Navigate } from "react-router";
import { LoginPage } from "./auth";
import { CalendarPage } from "./calendar"
import { AuthenticatedRoute } from "./components";



export const appRouter = createBrowserRouter([
    {
        path: "/auth/*",
        element: <LoginPage />
    },
    {
        path: '/',
        element: <AuthenticatedRoute>
            <CalendarPage />
        </AuthenticatedRoute>
    },
    {
        path: '/*',
        element: <AuthenticatedRoute>
            <CalendarPage />
        </AuthenticatedRoute>
    }
]);