import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { hashPassword, comparePassword, generateToken, authenticateToken, requireAdmin, type AuthRequest } from "./auth";
import { insertUserSchema, loginUserSchema, loginAdminSchema, insertBookingSchema } from "@shared/schema";
import { body, validationResult } from "express-validator";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const result = insertUserSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0].message });
      }

      const existingUser = await storage.getUserByEmail(result.data.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await hashPassword(result.data.password);
      const user = await storage.createUser({
        ...result.data,
        password: hashedPassword,
      });

      const token = generateToken(user.id, "user");
      
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const result = loginUserSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0].message });
      }

      const user = await storage.getUserByEmail(result.data.email);
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const isValidPassword = await comparePassword(result.data.password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const token = generateToken(user.id, "user");
      
      const { password, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/admin/login", async (req, res) => {
    try {
      const result = loginAdminSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0].message });
      }

      const admin = await storage.getAdminByUsername(result.data.username);
      if (!admin) {
        return res.status(401).json({ error: "Invalid username or password" });
      }

      const isValidPassword = await comparePassword(result.data.password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid username or password" });
      }

      const token = generateToken(admin.id, "admin");
      
      const { password, ...adminWithoutPassword } = admin;
      res.json({ admin: adminWithoutPassword, token });
    } catch (error) {
      console.error("Admin login error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res) => {
    try {
      if (req.user!.role === "admin") {
        const admin = await storage.getAdmin(req.user!.userId);
        if (!admin) {
          return res.status(404).json({ error: "Admin not found" });
        }
        const { password, ...adminWithoutPassword } = admin;
        return res.json({ user: adminWithoutPassword, role: "admin" });
      } else {
        const user = await storage.getUser(req.user!.userId);
        if (!user) {
          return res.status(404).json({ error: "User not found" });
        }
        const { password, ...userWithoutPassword } = user;
        return res.json({ user: userWithoutPassword, role: "user" });
      }
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/bookings", authenticateToken, async (req: AuthRequest, res) => {
    try {
      if (req.user!.role === "admin") {
        const bookings = await storage.getAllBookings();
        res.json(bookings);
      } else {
        const bookings = await storage.getUserBookings(req.user!.userId);
        res.json(bookings);
      }
    } catch (error) {
      console.error("Get bookings error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/bookings", authenticateToken, async (req: AuthRequest, res) => {
    try {
      if (req.user!.role !== "user") {
        return res.status(403).json({ error: "Only users can create bookings" });
      }

      const result = insertBookingSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0].message });
      }

      const booking = await storage.createBooking({
        ...result.data,
        userId: req.user!.userId,
      });

      res.json(booking);
    } catch (error) {
      console.error("Create booking error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/bookings/:id", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }

      if (req.user!.role !== "admin" && booking.userId !== req.user!.userId) {
        return res.status(403).json({ error: "Not authorized to delete this booking" });
      }

      await storage.deleteBooking(req.params.id);
      res.json({ message: "Booking deleted successfully" });
    } catch (error) {
      console.error("Delete booking error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/admin/users", authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const users = await storage.getAllUsers();
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error) {
      console.error("Get users error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/admin/bookings", authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json(bookings);
    } catch (error) {
      console.error("Get all bookings error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
