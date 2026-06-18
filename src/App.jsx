import { useState } from "react";
import { Layout } from "antd";
import ProtectedRoute from "./components/ProtectedRoute";

import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import HeaderBar from "./components/HeaderBar";

import Dashboard from "./pages/Dashboard";
// import Home from "./pages/Home";
// import Beneficiaries from "./pages/Beneficiaries";
import Volunteers from "./pages/Volunteers";
// import Donations from "./pages/Donations";
// import Campaigns from "./pages/Campaigns";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

const { Content } = Layout;
function App() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";



  return (
    <Layout style={{ minHeight: "100vh" }}>
      {!isLoginPage && (
        <Sidebar collapsed={collapsed} />
      )}

      <Layout>
        {!isLoginPage && (
          <HeaderBar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
          />
        )}

        <Content
          style={{
            margin: "20px",
            padding: "20px",
            background: "#fff",
            borderRadius: "10px",
          }}
        >
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />       <Route
              path="/volunteers"
              element={
                <ProtectedRoute>
                  <Volunteers />
                </ProtectedRoute>
              }
            />



            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;