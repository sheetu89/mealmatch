import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { OurWork } from "./components/OurWork";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { AuthForm } from "./components/Auth/AuthForm";
import { DonationForm } from "./components/DonationForm/DonationForm";
import { DonationSuccess } from "./components/DonationForm/DonationSuccess";
import { MyDonations } from "./components/DonationForm/MyDonations";
import { RequestFood } from "./components/RequestFood/RequestFood";
import { DonationDetails } from "./components/RequestFood/DonationDetails";
import { RequestSuccess } from "./components/RequestFood/RequestSuccess";
import { ClaimedDonations } from "./components/RequestFood/ClaimedDonations";

const mockStats = {
  foodSaved: 25000,
  peopleFed: 15000,
  activeDonors: 500,
  carbonReduced: 75,
};

function Home() {
  return (
    <>
      <Hero />
      <Stats stats={mockStats} />
      <OurWork />
      <About />
      <Contact />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<AuthForm type="signin" />} />
            <Route path="/signup" element={<AuthForm type="signup" />} />
            <Route path="/donate" element={<DonationForm />} />
            <Route path="/donations/success" element={<DonationSuccess />} />
            <Route path="/my-donations" element={<MyDonations />} />
            <Route path="/request" element={<RequestFood />} />
            <Route path="/request/:id" element={<DonationDetails />} />
            <Route path="/request/success" element={<RequestSuccess />} />
            <Route path="/claimed" element={<ClaimedDonations />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
