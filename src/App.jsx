import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { Route, Routes } from "react-router-dom";
import LoginForm from "./pages/Login";
import NotFound from "./pages/NotFound";
import RegisterForm from "./pages/Register";
import PrivateRoute from "./utils/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";

import AddNotes from "./components/AddNotes";
import NoteDetails from "./pages/NoteDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/note/:noteId" element={<NoteDetails />} />
        <Route path="/addNotes" element={<AddNotes />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
