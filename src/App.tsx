import Header from "./components/header.tsx";
import Footer from "./components/footer.tsx";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material"; 

function App() {
  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
    }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}> {}
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;
