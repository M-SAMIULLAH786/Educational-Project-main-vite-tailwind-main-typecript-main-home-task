import React, { useState } from "react"
import {
    FaHome,
    FaGraduationCap,
    FaUniversity,
    FaUserShield,
    FaUpload,
} from "react-icons/fa"
import { FiMenu, FiChevronDown, FiChevronRight } from "react-icons/fi"
import { Link, useLocation } from "react-router-dom"
import AccountDropdown from "./ui/AccountDropdown"
import { authService } from "@/services/authService"

const Sidebar = () => {
    const [openRegisterMenu, setOpenRegisterMenu] = useState(false)
    const [isCollapsed, setIsCollapsed] = useState(false)
    const location = useLocation()

    // Get current user from auth service
    const currentUser = authService.getCurrentUser()

    const menuItems = [
        { name: "Home", icon: <FaHome />, link: "/" },
        { name: "Degrees", icon: <FaGraduationCap />, link: "/degrees" },
        { name: "Colleges", icon: <FaUniversity />, link: "/colleges" },
        { name: "Super Admin", icon: <FaUserShield />, link: "/super-admin" },
    ]

    // Check if current route belongs to register dropdown
    const isRegisterActive = location.pathname.startsWith("/register")

    return (
        <div
            className={`relative flex flex-col full-screen text-foreground bg-background border-r border-border transition-all duration-150 ease-out ${isCollapsed ? "w-20" : "w-64"
                }`}
        >
            {/* Top section with collapse button */}
            <div className="flex items-center justify-between p-4 border-b border-border">
                {!isCollapsed && (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <FaGraduationCap className="text-primary-foreground" />
                        </div>
                        <span className="font-bold text-lg">EduPortal</span>
                    </div>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                    title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    <FiMenu className="text-xl" />
                </button>
            </div>

            {/* Scrollable navigation area */}
            <div className="flex-1 overflow-y-auto p-4 pb-24">
                <nav className="flex flex-col gap-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.link}
                            className={`flex items-center gap-3 transition-all duration-300 p-3 rounded-lg ${location.pathname === item.link
                                ? "bg-primary text-primary-foreground"
                                : "hover:bg-accent hover:text-accent-foreground"
                                }`}
                            title={isCollapsed ? item.name : ""}
                        >
                            <span className="text-lg flex-shrink-0">{item.icon}</span>
                            <span className={`font-medium transition-all duration-150 ${isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"}`}>
                                {item.name}
                            </span>
                        </Link>
                    ))}

                    {/* Register Dropdown */}
                    <div>
                        <button
                            onClick={() => setOpenRegisterMenu(!openRegisterMenu)}
                            className={`flex items-center justify-between w-full gap-3 transition-all duration-300 p-3 rounded-lg ${isRegisterActive
                                ? "bg-primary text-primary-foreground"
                                : "hover:bg-accent hover:text-accent-foreground"
                                }`}
                            title={isCollapsed ? "Register" : ""}
                        >
                            <div className="flex items-center gap-3">
                                <FaUpload className="text-lg flex-shrink-0" />
                                <span className={`font-medium transition-all duration-150 ${isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"}`}>
                                    Register
                                </span>
                            </div>
                            {!isCollapsed && (
                                <span className={`transition-transform duration-150 ${openRegisterMenu || isRegisterActive ? "rotate-180" : ""}`}>
                                    <FiChevronDown />
                                </span>
                            )}
                        </button>

                        {/* Dropdown content with smooth animation */}
                        <div className={`overflow-hidden transition-all duration-300 ${(openRegisterMenu || isRegisterActive) && !isCollapsed ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}>
                            <div className="ml-8 mt-2 flex flex-col gap-1">
                                <Link
                                    to="/register-degree"
                                    className={`px-3 py-2 rounded-lg transition-colors text-sm ${location.pathname === "/register-degree"
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-accent hover:text-accent-foreground"
                                        }`}
                                >
                                    Register Degree
                                </Link>
                                <Link
                                    to="/register-college"
                                    className={`px-3 py-2 rounded-lg transition-colors text-sm ${location.pathname === "/register-college"
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-accent hover:text-accent-foreground"
                                        }`}
                                >
                                    Register College
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Bottom user section - Always visible */}
            <div className="absolute bottom-0 left-0 right-0 bg-muted/40 border-t border-border z-10">
                <div className={`flex items-center p-3 transition-all duration-150 ${isCollapsed ? "justify-center" : "justify-between"}`}>
                    {!isCollapsed && (
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-primary-foreground font-bold text-sm">
                                    {(currentUser?.name || 'U').charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div>
                                <p className="font-medium text-sm">{currentUser?.name || 'User'}</p>
                                <p className="text-xs text-muted-foreground">{currentUser?.role || 'user'}</p>
                            </div>
                        </div>
                    )}
                    {/* AccountDropdown always visible */}
                    <div className="flex items-center">
                        <AccountDropdown />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Sidebar
