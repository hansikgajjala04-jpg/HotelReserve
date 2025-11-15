import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { Calendar, Clock, Users, CheckCircle, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";

export default function Booking() {
  const { toast } = useToast();
  const { user, logout, token } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user || user.role !== "user") {
      setLocation("/login");
    }
  }, [user, setLocation]);
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    guests: 2,
    tableNumber: ""
  });
  const [error, setError] = useState("");

  const timeSlots = [
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
    "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
  ];

  const tables = [
    { number: "T1", capacity: 2, available: true },
    { number: "T2", capacity: 2, available: true },
    { number: "T3", capacity: 4, available: true },
    { number: "T4", capacity: 4, available: false },
    { number: "T5", capacity: 6, available: true },
    { number: "T6", capacity: 6, available: true },
    { number: "T7", capacity: 8, available: true },
    { number: "T8", capacity: 8, available: false }
  ];

  const handleDateTimeSubmit = () => {
    if (!bookingData.date || !bookingData.time) {
      setError("Please select both date and time");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleTableSelect = (tableNumber: string) => {
    setBookingData({ ...bookingData, tableNumber });
    setError("");
  };

  const handleConfirmBooking = async () => {
    if (!bookingData.tableNumber) {
      setError("Please select a table");
      return;
    }
    
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          tableNumber: bookingData.tableNumber,
          date: bookingData.date,
          time: bookingData.time,
          guests: bookingData.guests,
          userId: user?.id,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Booking failed");
      }

      toast({
        title: "Booking Confirmed!",
        description: `Your table ${bookingData.tableNumber} is reserved for ${bookingData.date} at ${bookingData.time}`,
      });
      
      setBookingData({ date: "", time: "", guests: 2, tableNumber: "" });
      setStep(1);
    } catch (err: any) {
      setError(err.message || "Failed to create booking");
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        isLoggedIn={true} 
        userName={user.name} 
        onLogout={logout} 
      />
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" data-testid="text-booking-title">Book Your Table</h1>
          <p className="text-lg text-muted-foreground">Select your preferred date, time, and table</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              {step > 1 ? <CheckCircle className="h-5 w-5" /> : "1"}
            </div>
            <span className={`text-sm font-medium ${step >= 1 ? 'text-foreground' : 'text-muted-foreground'}`}>Date & Time</span>
          </div>
          <div className="w-12 h-0.5 bg-border" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              {step > 2 ? <CheckCircle className="h-5 w-5" /> : "2"}
            </div>
            <span className={`text-sm font-medium ${step >= 2 ? 'text-foreground' : 'text-muted-foreground'}`}>Choose Table</span>
          </div>
          <div className="w-12 h-0.5 bg-border" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              3
            </div>
            <span className={`text-sm font-medium ${step >= 3 ? 'text-foreground' : 'text-muted-foreground'}`}>Confirm</span>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6" data-testid="alert-error">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Select Date & Time
                  </CardTitle>
                  <CardDescription>Choose when you'd like to dine with us</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={bookingData.date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                      data-testid="input-date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guests">Number of Guests</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="guests"
                        type="number"
                        min="1"
                        max="10"
                        value={bookingData.guests}
                        onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                        className="pl-9"
                        data-testid="input-guests"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Time *</Label>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={bookingData.time === time ? "default" : "outline"}
                          className="w-full"
                          onClick={() => setBookingData({ ...bookingData, time })}
                          data-testid={`button-time-${time}`}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={handleDateTimeSubmit}
                    data-testid="button-continue"
                  >
                    Continue to Table Selection
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Choose Your Table
                  </CardTitle>
                  <CardDescription>Select an available table for your party</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {tables.map((table) => (
                      <Card
                        key={table.number}
                        className={`cursor-pointer transition-all ${
                          !table.available 
                            ? 'opacity-50 cursor-not-allowed' 
                            : bookingData.tableNumber === table.number
                            ? 'ring-2 ring-primary'
                            : 'hover-elevate'
                        }`}
                        onClick={() => table.available && handleTableSelect(table.number)}
                        data-testid={`card-table-${table.number}`}
                      >
                        <CardContent className="p-6 text-center">
                          <div className="text-2xl font-bold mb-2">{table.number}</div>
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-2">
                            <Users className="h-3 w-3" />
                            <span>{table.capacity} seats</span>
                          </div>
                          <Badge variant={table.available ? "default" : "secondary"}>
                            {table.available ? "Available" : "Booked"}
                          </Badge>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="w-full" 
                      onClick={() => setStep(1)}
                      data-testid="button-back"
                    >
                      Back
                    </Button>
                    <Button 
                      className="w-full" 
                      onClick={handleConfirmBooking}
                      disabled={!bookingData.tableNumber}
                      data-testid="button-confirm"
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:sticky lg:top-20 h-fit">
            <Card>
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Date</div>
                      <div className="font-medium" data-testid="text-summary-date">
                        {bookingData.date || "Not selected"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Time</div>
                      <div className="font-medium" data-testid="text-summary-time">
                        {bookingData.time || "Not selected"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <div className="text-sm text-muted-foreground">Guests</div>
                      <div className="font-medium" data-testid="text-summary-guests">
                        {bookingData.guests} {bookingData.guests === 1 ? 'guest' : 'guests'}
                      </div>
                    </div>
                  </div>

                  {bookingData.tableNumber && (
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <div className="text-sm text-muted-foreground">Table</div>
                        <div className="font-medium" data-testid="text-summary-table">
                          {bookingData.tableNumber}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
