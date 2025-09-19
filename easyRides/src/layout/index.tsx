"use client"

import { AdminLayout } from "@/components/admin-layout"
import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  CardMedia,
  Typography,
  Button,
  Chip,
  Grid,
  Box,
} from "@mui/material"

// Import MUI icons
import PeopleIcon from "@mui/icons-material/People"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import TrendingUpIcon from "@mui/icons-material/TrendingUp"
import TrendingDownIcon from "@mui/icons-material/TrendingDown"
import BarChartIcon from "@mui/icons-material/BarChart"
import DownloadIcon from "@mui/icons-material/Download"

const stats = [
  {
    title: "Total Users",
    value: "2,847",
    change: "+12.5%",
    icon: PeopleIcon,
    trend: "up",
  },
  {
    title: "Total Orders",
    value: "1,234",
    change: "+8.2%",
    icon: ShoppingCartIcon,
    trend: "up",
  },
  {
    title: "Revenue",
    value: "$45,231",
    change: "+15.3%",
    icon: AttachMoneyIcon,
    trend: "up",
  },
  {
    title: "Active Sessions",
    value: "573",
    change: "-2.1%",
    icon: BarChartIcon,
    trend: "down",
  },
]

const recentOrders = [
  { id: "#3210", customer: "John Doe", amount: "$250.00", status: "completed" },
  { id: "#3209", customer: "Jane Smith", amount: "$180.50", status: "pending" },
  { id: "#3208", customer: "Bob Johnson", amount: "$320.75", status: "completed" },
  { id: "#3207", customer: "Alice Brown", amount: "$95.25", status: "cancelled" },
]

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {/* Page Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Dashboard
            </Typography>
            <Typography color="text.secondary">
              Welcome back! Here's what's happening with your business today.
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<DownloadIcon />}>
            Export Report
          </Button>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={3}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.title}>
              <Card>
                <CardHeader
                  title={
                    <Typography variant="body2" fontWeight="medium">
                      {stat.title}
                    </Typography>
                  }
                  action={<stat.icon color="action" />}
                />
                <CardContent>
                  <Typography variant="h5" fontWeight="bold">
                    {stat.value}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    {stat.trend === "up" ? (
                      <TrendingUpIcon fontSize="small" color="success" />
                    ) : (
                      <TrendingDownIcon fontSize="small" color="error" />
                    )}
                    <Typography
                      variant="body2"
                      color={stat.trend === "up" ? "success.main" : "error.main"}
                    >
                      {stat.change}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      from last month
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Recent Orders + Quick Actions */}
        <Grid container spacing={3}>
          {/* Recent Orders */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardHeader
                title={<Typography variant="h6">Recent Orders</Typography>}
                subheader="Latest orders from your customers"
              />
              <CardContent>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {recentOrders.map((order) => (
                    <Box
                      key={order.id}
                      sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            bgcolor: "action.hover",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <ShoppingCartIcon fontSize="small" />
                        </Box>
                        <Box>
                          <Typography fontWeight="medium">{order.customer}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {order.id}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography fontWeight="medium">{order.amount}</Typography>
                        <Chip
                          label={order.status}
                          color={
                            order.status === "completed"
                              ? "success"
                              : order.status === "pending"
                              ? "warning"
                              : "error"
                          }
                          size="small"
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardHeader
                title={<Typography variant="h6">Quick Actions</Typography>}
                subheader="Common tasks and shortcuts"
              />
              <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <Button variant="outlined" startIcon={<PeopleIcon />}>
                  Add New User
                </Button>
                <Button variant="outlined" startIcon={<ShoppingCartIcon />}>
                  Create Order
                </Button>
                <Button variant="outlined" startIcon={<TrendingUpIcon />}>
                  View Analytics
                </Button>
                <Button variant="outlined" startIcon={<DownloadIcon />}>
                  Export Data
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </AdminLayout>
  )
}
