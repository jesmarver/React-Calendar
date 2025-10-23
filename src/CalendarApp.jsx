import { BrowserRouter, RouterProvider } from "react-router"
import { appRouter } from "./app.router"


export const CalendarApp = () => {
    return (
        <RouterProvider router={appRouter} />
    )
}
