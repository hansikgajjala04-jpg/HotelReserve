import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import { Users, Calendar, TrendingUp, Clock, Search, Eye, Trash2, Mail, Phone } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [viewMode, setViewMode] = useState<"bookings" | "users">("bookings");

  const stats = [
    { label: "Total Bookings", value: "156", icon: Calendar, color: "text-primary" },
    { label: "Today's Bookings", value: "24", icon: Clock, color: "text-chart-2" },
    { label: "Total Users", value: "89", icon: Users, color: "text-chart-3" },
    { label: "This Month", value: "+23%", icon: TrendingUp, color: "text-chart-1" }
  ];

  const bookings = [
    { id: 1, userName: "Alice Johnson", email: "alice@example.com", table: "T3", date: "2024-11-20", time: "7:00 PM", guests: 4, status: "confirmed" },
    { id: 2, userName: "Bob Smith", email: "bob@example.com", table: "T1", date: "2024-11-20", time: "8:00 PM", guests: 2, status: "confirmed" },
    { id: 3, userName: "Carol Williams", email: "carol@example.com", table: "T5", date: "2024-11-21", time: "6:30 PM", guests: 6, status: "pending" },
    { id: 4, userName: "David Brown", email: "david@example.com", table: "T2", date: "2024-11-21", time: "7:30 PM", guests: 2, status: "confirmed" },
    { id: 5, userName: "Emma Davis", email: "emma@example.com", table: "T7", date: "2024-11-22", time: "8:00 PM", guests: 8, status: "confirmed" }
  ];

  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "+1 555-0101", bookings: 5, joined: "2024-10-15" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "+1 555-0102", bookings: 3, joined: "2024-10-20" },
    { id: 3, name: "Carol Williams", email: "carol@example.com", phone: "+1 555-0103", bookings: 7, joined: "2024-09-10" },
    { id: 4, name: "David Brown", email: "david@example.com", phone: "+1 555-0104", bookings: 2, joined: "2024-11-01" },
    { id: 5, name: "Emma Davis", email: "emma@example.com", phone: "+1 555-0105", bookings: 4, joined: "2024-10-05" }
  ];

  const filteredBookings = bookings.filter(booking =>
    booking.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.table.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation isLoggedIn={true} isAdmin={true} userName="Admin" onLogout={() => console.log('Logout')} />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" data-testid="text-dashboard-title">Admin Dashboard</h1>
          <p className="text-lg text-muted-foreground">Manage bookings and users</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx} data-testid={`card-stat-${idx}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle>
                  {viewMode === "bookings" ? "All Bookings" : "Registered Users"}
                </CardTitle>
                <CardDescription>
                  {viewMode === "bookings" 
                    ? "View and manage table reservations" 
                    : "View all registered users"}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "bookings" ? "default" : "outline"}
                  onClick={() => setViewMode("bookings")}
                  data-testid="button-view-bookings"
                >
                  Bookings
                </Button>
                <Button
                  variant={viewMode === "users" ? "default" : "outline"}
                  onClick={() => setViewMode("users")}
                  data-testid="button-view-users"
                >
                  Users
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={viewMode === "bookings" ? "Search bookings..." : "Search users..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search"
                />
              </div>
            </div>

            {viewMode === "bookings" ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Table</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Guests</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBookings.map((booking) => (
                      <TableRow key={booking.id} data-testid={`row-booking-${booking.id}`}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{booking.userName}</div>
                            <div className="text-sm text-muted-foreground">{booking.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{booking.table}</Badge>
                        </TableCell>
                        <TableCell>{booking.date}</TableCell>
                        <TableCell>{booking.time}</TableCell>
                        <TableCell>{booking.guests}</TableCell>
                        <TableCell>
                          <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setSelectedBooking(booking)}
                              data-testid={`button-view-${booking.id}`}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => console.log('Delete booking:', booking.id)}
                              data-testid={`button-delete-${booking.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Bookings</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} data-testid={`row-user-${user.id}`}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="h-3 w-3 text-muted-foreground" />
                              <span>{user.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Phone className="h-3 w-3" />
                              <span>{user.phone}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{user.bookings} bookings</Badge>
                        </TableCell>
                        <TableCell>{user.joined}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => console.log('View user:', user.id)}
                            data-testid={`button-view-user-${user.id}`}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent data-testid="dialog-booking-details">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription>Complete information about this reservation</DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Customer</div>
                <div className="font-medium">{selectedBooking.userName}</div>
                <div className="text-sm text-muted-foreground">{selectedBooking.email}</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Table</div>
                  <Badge variant="outline">{selectedBooking.table}</Badge>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Guests</div>
                  <div className="font-medium">{selectedBooking.guests}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Date</div>
                  <div className="font-medium">{selectedBooking.date}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Time</div>
                  <div className="font-medium">{selectedBooking.time}</div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Status</div>
                <Badge variant={selectedBooking.status === "confirmed" ? "default" : "secondary"}>
                  {selectedBooking.status}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
