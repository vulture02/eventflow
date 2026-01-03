import AdminLayout from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { motion } from "framer-motion";
import { Download, Mail, Search } from "lucide-react";
import { useState } from "react";

const registrations = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    event: "Tech Innovation Summit 2025",
    date: "Jan 25, 2025",
    status: "confirmed",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    event: "Tech Innovation Summit 2025",
    date: "Jan 24, 2025",
    status: "confirmed",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    event: "React Workshop",
    date: "Jan 23, 2025",
    status: "pending",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    event: "Startup Funding Masterclass",
    date: "Jan 22, 2025",
    status: "confirmed",
  },
  {
    id: "5",
    name: "Chris Brown",
    email: "chris@example.com",
    event: "Tech Innovation Summit 2025",
    date: "Jan 21, 2025",
    status: "cancelled",
  },
];

const AdminRegistrations = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRegistrations = registrations.filter(
    (reg) =>
      reg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.event.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout
      title="Registrations"
      description="View and manage event registrations"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search registrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>

        <div className="card-elevated overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Attendee</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Registration Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRegistrations.map((reg) => (
                <TableRow key={reg.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{reg.name}</p>
                      <p className="text-sm text-muted-foreground">{reg.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{reg.event}</TableCell>
                  <TableCell>{reg.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        reg.status === "confirmed"
                          ? "success"
                          : reg.status === "pending"
                          ? "warning"
                          : "destructive"
                      }
                    >
                      {reg.status.charAt(0).toUpperCase() + reg.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <Mail className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredRegistrations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No registrations found</p>
            </div>
          )}
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default AdminRegistrations;
