
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HireAILandingPage from "./pages/landing"; 
import { ClerkProvider } from "@clerk/clerk-react";

const App = () => {


  return (
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} afterSignOutUrl="/">
      <Router>
        <Routes>
          <Route path="/" element={<HireAILandingPage />} />
        </Routes>
      </Router>
    </ClerkProvider>
  );
};
export default App;
