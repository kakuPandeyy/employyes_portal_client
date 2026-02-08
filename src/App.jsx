import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login';
import AdminDashboard from './pages/adminDashbord';


import './App.css';

function App() {
  return (
    <>
      {/* ToastContainer for notification if password invalid or any error come from server  */}

      <ToastContainer position="top-right" autoClose={1000} theme="colored" hideProgressBar />

      <BrowserRouter>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/register" element={<Register />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
