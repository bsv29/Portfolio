import { Box } from "@mui/material"
import { ThemeProvider } from "../context/ThemeContext"
import Navbar, { navItems } from "../components/navbar/Navbar"

const PageLayout = () => {

    return (
        <ThemeProvider>
            <Navbar />
            <Box component="main">
                {navItems.map((item) => (
                    <Box
                        key={item.name}
                        id={item.name.toLowerCase()}
                        sx={{
                            // minHeight: '100vh',
                            padding: '80px 20px',
                            display: 'flex',
                            flexDirection: 'column',
                    
                        }}
                    >
                        {item.component}
                    </Box>
                ))}
            </Box>
        </ThemeProvider>
    )
}

export default PageLayout