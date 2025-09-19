import {
  Dashboard,
  People,
  Description,
  Settings,
  BarChart,
  ShoppingCart,
} from "@mui/icons-material"
import type { MenuItemSideBar } from "@/types"

export const menuItems: MenuItemSideBar[] = [
  { icon: Dashboard, label: "Tổng quan", href: "/admin", hasPermission: true },
  { icon: BarChart, label: "Quản lý doanh nghiệp / đại lý", href: "/admin/analytics", hasPermission: true },
  { icon: People, label: "Quản lý tài xế", href: "/admin/users" , hasPermission: true },
  { icon: ShoppingCart, label: "Orders", href: "/admin/orders", hasPermission: true },
  { icon: Description, label: "Reports", href: "/admin/reports", hasPermission: true },
  { icon: Settings, label: "Settings", href: "/admin/settings" , hasPermission: true},
]
