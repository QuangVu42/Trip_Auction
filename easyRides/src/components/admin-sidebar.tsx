"use client"

import { useState } from "react"
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
  Card,
  CardContent,
  IconButton,
  Collapse,
} from "@mui/material"
import { menuItems } from "@/config/sidebarConfig"

import {
  Dashboard,
  Close,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
  isCollapsed: boolean
  onCollapse: () => void
  isHidden: boolean
  onHide: () => void
}

export function AdminSidebar({ isOpen, onToggle, isCollapsed, onCollapse, isHidden, onHide }: SidebarProps) {
  const [activeItem, setActiveItem] = useState("Dashboard")

  if (isHidden) {
    return null
  }

  const sidebarWidth = isCollapsed ? 70 : 240

  const sidebarContent = (
    <Box sx={{ width: sidebarWidth, height: "100%", display: "flex", flexDirection: "column", overflowX: "hidden" }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                bgcolor: "primary.main",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Dashboard sx={{ color: "primary.contrastText", fontSize: 20 }} />
            </Box>
            <Collapse in={!isCollapsed} orientation="horizontal">
              <Typography variant="h6" sx={{ fontWeight: "bold", ml: 1 }}>
                Admin
              </Typography>
            </Collapse>
          </Box>

          <Box sx={{ display: { xs: "none", lg: "flex" }, gap: 0.5 }}>
            <IconButton size="small" onClick={onCollapse}>
              {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
            </IconButton>
            <IconButton size="small" onClick={onHide}>
              <Close />
            </IconButton>
          </Box>

          <IconButton size="small" onClick={onToggle} sx={{ display: { xs: "block", lg: "none" } }}>
            <Close />
          </IconButton>
        </Box>
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, p: 1 }}>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                selected={activeItem === item.label}
                onClick={() => setActiveItem(item.label)}
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                  minHeight: 44,
                  justifyContent: isCollapsed ? "center" : "flex-start",
                  px: isCollapsed ? 1 : 2,
                }}
              >
                <ListItemIcon sx={{ minWidth: isCollapsed ? "auto" : 40 }}>
                  <item.icon />
                </ListItemIcon>
                <Collapse in={!isCollapsed} orientation="horizontal">
                  <ListItemText primary={item.label} />
                </Collapse>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

    </Box>
  )

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={isOpen}
        onClose={onToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: 240,
            bgcolor: "background.paper",
            overflowX: "hidden",
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", lg: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: sidebarWidth,
            bgcolor: "background.paper",
            transition: "width 0.3s ease",
            overflowX: "hidden",
          },
        }}
        open
      >
        {sidebarContent}
      </Drawer>
    </>
  )
}
