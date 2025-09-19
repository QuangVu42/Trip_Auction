"use client"

import type React from "react"

import { AppBar, Toolbar, IconButton, InputBase, Badge, Avatar, Menu, MenuItem, Box, alpha } from "@mui/material"
import { Menu as MenuIcon, Search, Notifications, Brightness4, Visibility } from "@mui/icons-material"
import { useState } from "react"

interface HeaderProps {
  onMenuToggle: () => void
  sidebarWidth: number
  onShowSidebar: () => void
  isHidden: boolean
}

export function AdminHeader({ onMenuToggle, sidebarWidth, onShowSidebar, isHidden }: HeaderProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <AppBar
      position="fixed"
      sx={{
        ml: { lg: isHidden ? 0 : `${sidebarWidth}px` },
        width: { lg: isHidden ? "100%" : `calc(100% - ${sidebarWidth}px)` },
        bgcolor: "background.paper",
        color: "text.primary",
        boxShadow: 1,
        borderBottom: 1,
        borderColor: "divider",
        transition: "margin 0.3s ease, width 0.3s ease",
      }}
    >
      <Toolbar>
        {/* Left section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
          <IconButton edge="start" onClick={onMenuToggle} sx={{ display: { xs: "block", lg: "none" } }}>
            <MenuIcon />
          </IconButton>

          {isHidden && (
            <IconButton edge="start" onClick={onShowSidebar} sx={{ display: { xs: "none", lg: "block" } }}>
              <Visibility />
            </IconButton>
          )}

          {/* Search */}
          <Box
            sx={{
              position: "relative",
              borderRadius: 1,
              backgroundColor: alpha("#000", 0.05),
              "&:hover": {
                backgroundColor: alpha("#000", 0.08),
              },
              ml: 1,
              width: { xs: "auto", md: 320 },
              display: { xs: "none", md: "block" },
            }}
          >
            <Box
              sx={{
                padding: "0 16px",
                height: "100%",
                position: "absolute",
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Search />
            </Box>
            <InputBase
              placeholder="Search…"
              sx={{
                color: "inherit",
                "& .MuiInputBase-input": {
                  padding: "8px 8px 8px 0",
                  paddingLeft: "48px",
                  width: "100%",
                },
              }}
            />
          </Box>
        </Box>

        {/* Right section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Notifications */}
          <IconButton>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          {/* Theme toggle */}
          <IconButton>
            <Brightness4 />
          </IconButton>

          {/* User menu */}
          <IconButton onClick={handleMenu}>
            <Avatar sx={{ width: 32, height: 32 }}>AD</Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>Settings</MenuItem>
            <MenuItem onClick={handleClose}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
