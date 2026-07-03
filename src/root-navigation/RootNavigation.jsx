import { ThemeProvider } from "../context/ThemeContext"

const RouteNavigation = () => {

    return (
        <>
            {/* <RouterProvider router={router} /> */}
            <ThemeProvider>
            <Navbar />
            
            </ThemeProvider>
        </>
    )
}

export default RouteNavigation