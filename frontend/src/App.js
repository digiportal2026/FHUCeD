import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

// Layout Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import AppleVarieties from "./pages/AppleVarieties";
import CiderMaking from "./pages/CiderMaking";
import CurryGuide from "./pages/CurryGuide";
import Pairings from "./pages/Pairings";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Layout wrapper
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apples" element={<AppleVarieties />} />
            <Route path="/cider-making" element={<CiderMaking />} />
            <Route path="/curries" element={<CurryGuide />} />
            <Route path="/pairings" element={<Pairings />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
