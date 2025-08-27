import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "../Pages/layout";
import DegreesPage from "../Pages/DegreeSimple";
import RegisterDegreePage from "../Pages/RegisterDegree";
import CollegesPage from "../Pages/Colleges";
import RegisterCollegePage from "../Pages/RegisterCollege";
import LoginPage from "../Pages/LoginPage";
import SuperAdmin from "../Pages/SuperAdmin";
import Calendar02 from "../components/calendar-02";
import { RequireAuth } from "../components/RequireAuth";

// Public routes - accessible without authentication
export const publicRoutes = [
    {
        path: "/login",
        element: <LoginPage />
    },
    {
        path: "/calender-02",
        element: <Calendar02 />
    }
];

// Private routes - require authentication
export const privateRoutes = [
    {
        path: "degrees",
        element: <DegreesPage />
    },
    {
        path: "register-degree",
        element: <RegisterDegreePage />
    },
    {
        path: "colleges",
        element: <CollegesPage />
    },
    {
        path: "register-college",
        element: <RegisterCollegePage />
    },
    {
        path: "super-admin",
        element: <SuperAdmin />
    }
];

function AppRouter() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                {publicRoutes.map((route, index) => (
                    <Route key={index} path={route.path} element={route.element} />
                ))}

                {/* Private Routes - wrapped with RequireAuth */}
                <Route path="/" element={
                    <RequireAuth>
                        <DashboardLayout />
                    </RequireAuth>
                }>
                    {privateRoutes.map((route, index) => (
                        <Route key={index} path={route.path} element={route.element} />
                    ))}
                </Route>
            </Routes>
        </Router>
    );
}

export default AppRouter;
