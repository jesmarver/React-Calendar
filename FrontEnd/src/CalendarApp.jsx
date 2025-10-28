import { BrowserRouter, RouterProvider } from "react-router"
import { appRouter } from "./app.router"
import { Provider } from "react-redux"
import { store } from "./store/store"


export const CalendarApp = () => {
    return (
        <Provider store={store}>
            <RouterProvider router={appRouter} />
        </Provider>
    )
}
