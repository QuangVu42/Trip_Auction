"use client"

import type React from "react"
import { useState } from "react"
import { Box, Toolbar } from "@mui/material"
import { AdminSidebar } from "./admin-sidebar"
import { AdminHeader } from "./admin-header"

interface AdminLayoutProps {
  children: React.ReactNode
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sidebarHidden, setSidebarHidden] = useState(false)

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const toggleCollapse = () => setSidebarCollapsed(!sidebarCollapsed)
  const hideSidebar = () => setSidebarHidden(true)
  const showSidebar = () => {
    setSidebarHidden(false)
    setSidebarCollapsed(false)
  }

  const sidebarWidth = sidebarHidden ? 0 : sidebarCollapsed ? 72 : 240

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onToggle={toggleSidebar}
        isCollapsed={sidebarCollapsed}
        onCollapse={toggleCollapse}
        isHidden={sidebarHidden}
        onHide={hideSidebar}
      />

      {/* Nội dung chính */}
      <Box
        sx={{
          flexGrow: 1,
          ml: `${sidebarWidth}px`, // 👈 thêm để main cũng đẩy ra
          transition: "margin-left 0.3s ease", // mượt hơn khi toggle
        }}
      >
        <AdminHeader
          onMenuToggle={toggleSidebar}
          sidebarWidth={sidebarWidth}
          onShowSidebar={showSidebar}
          isHidden={sidebarHidden}
        />

        <Toolbar />
        <Box component="main" sx={{ p: 3 }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
