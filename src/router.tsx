import { createBrowserRouter } from "react-router-dom"
import Landing from "./pages/Landing"
import AppLayout from "./layouts/AppLayout"
import AdminLayout from "./layouts/AdminLayout"

import Dashboard from "./pages/Dashboard"
import Mode from "./app/route/Mode"
import Places from "./app/route/Places"
import MapSelect from "./app/route/MapSelect"
import Preview from "./app/route/Preview"
import History from "./app/history/History"
import Achievements from "./app/gamification/Achievements"
import Ranking from "./app/gamification/Ranking"
import Statistics from "./app/stats/Statistics"

import AdminDashboard from "./app/admin/AdminDashboard"
import Reports from "./app/admin/Reports"
import NotFound from "./pages/NotFound"

export const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  {
    path: "/app",
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "route/mode", element: <Mode /> },
      { path: "route/places", element: <Places /> },
      { path: "route/map", element: <MapSelect /> },
      { path: "route/preview", element: <Preview /> },
      { path: "history", element: <History /> },
      { path: "achievements", element: <Achievements /> },
      { path: "ranking", element: <Ranking /> },
      { path: "stats", element: <Statistics /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "reports", element: <Reports /> },
    ],
  },
  { path: "*", element: <NotFound /> },
])
