import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Users, Eye } from "lucide-react";

const stats = [
  {
    title: "Total Events",
    value: "12",
    change: "+2 this month",
    icon: Calendar,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Total Registrations",
    value: "487",
    change: "+34% vs last month",
    icon: Users,
    color: "bg-success/10 text-success",
  },
  {
    title: "Event Views",
    value: "2,847",
    change: "+12% this week",
    icon: Eye,
    color: "bg-accent/10 text-accent",
  },
  {
    title: "Conversion Rate",
    value: "17.1%",
    change: "+2.3% improvement",
    icon: TrendingUp,
    color: "bg-warning/10 text-warning",
  },
];

const recentRegistrations = [
  { name: "John Doe", event: "Tech Innovation Summit", time: "2 hours ago" },
  { name: "Jane Smith", event: "React Workshop", time: "5 hours ago" },
  { name: "Mike Johnson", event: "Startup Masterclass", time: "1 day ago" },
  { name: "Sarah Wilson", event: "Tech Innovation Summit", time: "1 day ago" },
];

const AdminDashboard = () => {
  return (
    <AdminLayout
      title="Dashboard"
      description="Overview of your events and registrations"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Registrations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRegistrations.map((reg, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="font-medium text-foreground">{reg.name}</p>
                      <p className="text-sm text-muted-foreground">{reg.event}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{reg.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h4 className="font-medium text-foreground mb-1">Create New Event</h4>
                <p className="text-sm text-muted-foreground">
                  Start planning your next event with AI-powered validation.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <h4 className="font-medium text-foreground mb-1">View Analytics</h4>
                <p className="text-sm text-muted-foreground">
                  Check detailed insights on your event performance.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <h4 className="font-medium text-foreground mb-1">Export Data</h4>
                <p className="text-sm text-muted-foreground">
                  Download registration data for your events.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
