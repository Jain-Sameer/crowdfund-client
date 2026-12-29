import { Route, Routes } from "react-router-dom";

import { Sidebar, Navbar } from "./components";
import { CampaignDetails, CreateCampaign, Home, Profile } from "./pages";
import HeroSection from "./components/HeroSection";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Projects from "./pages/Projects"
import Charity from "./pages/Charity";
import ProtectedPage from "./components/ProtectedPage";
const Layout = ({ children }) => (
  <div className="flex min-h-screen">
    <Sidebar />
    <div className="min-w-0 flex-1">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  </div>
);

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HeroSection />} />
      <Route path="/sign-in" element={<Login />}></Route>
      <Route path="/sign-up" element={<Signup />}></Route>
      <Route
        path="/home"
        element={
         
          <Layout>
            <Home></Home>
          </Layout>
    
         
        }
      />
      <Route
        path="/projects"
        element={
          <Layout>
            <Projects></Projects>
          </Layout>
        }
      />
      <Route
        path="/charities"
        element={
          <Layout>
            <Charity></Charity>
          </Layout>
        }
      />
      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />
      <Route
        path="/create-campaign"
        element={
          <Layout>
            <CreateCampaign />
          </Layout>
        }
      />
      <Route
        path="/campaign-details/:id"
        element={
          <Layout>
            <CampaignDetails></CampaignDetails>
          </Layout>
        }
      />
    </Routes>
  );
};
export default App;
