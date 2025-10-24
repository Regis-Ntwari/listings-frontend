import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import { ToastContainer } from "react-toastify";
import HouseDetailPage from "./pages/details/house_detail_page";
import CarDetailPage from "./pages/details/car_detail_page";
import PlotDetailPage from "./pages/details/plot_detail_page";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/house/:id" element={<HouseDetailPage/>}/>
        <Route path="/car/:id" element={<CarDetailPage/>}/>
        <Route path="/plot/:id" element={<PlotDetailPage/>}/>
      </Routes>
      <ToastContainer position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark" />
    </Router>
  )
}

export default App
