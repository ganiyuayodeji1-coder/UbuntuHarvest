import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPriceInquirySchema, insertContactMessageSchema } from "@shared/schema";
import nodemailer from "nodemailer";

export async function registerRoutes(app: Express): Promise<Server> {
  // Price inquiry endpoint
  app.post("/api/price-inquiry", async (req, res) => {
    try {
      const inquiry = insertPriceInquirySchema.parse(req.body);
      const created = await storage.createPriceInquiry(inquiry);
      
      // Send email notification
      try {
        await sendPriceInquiryEmail(inquiry);
      } catch (emailError) {
        console.error("Failed to send email notification:", emailError);
        // Continue even if email fails - don't block the response
      }
      
      res.json({ success: true, inquiry: created });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Invalid data" 
      });
    }
  });

  // Contact message endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const message = insertContactMessageSchema.parse(req.body);
      const created = await storage.createContactMessage(message);
      
      // Send email notification
      try {
        await sendContactMessageEmail(message);
      } catch (emailError) {
        console.error("Failed to send contact email notification:", emailError);
        // Continue even if email fails - don't block the response
      }
      
      res.json({ success: true, message: created });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : "Invalid data" 
      });
    }
  });

  // Get all price inquiries (for admin purposes)
  app.get("/api/price-inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getAllPriceInquiries();
      res.json({ success: true, inquiries });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: "Failed to fetch inquiries" 
      });
    }
  });

  // Get all contact messages (for admin purposes)
  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getAllContactMessages();
      res.json({ success: true, messages });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: "Failed to fetch messages" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Email configuration and helper function
async function sendPriceInquiryEmail(inquiry: any) {
  // Create transporter using environment variables for email credentials
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT || "587"),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  const emailContent = `
New Price Inquiry Received

Product: ${inquiry.product}
Customer: ${inquiry.name}
Email: ${inquiry.email}
Phone: ${inquiry.phone}
Quantity: ${inquiry.quantity}
Delivery Address: ${inquiry.deliveryAddress}

Please follow up with this customer promptly.

Best regards,
Ubuntu Harvests System
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER || "noreply@ubuntuharvest.com",
    to: "ubuntuharvests@gmail.com",
    cc: "ganiyuayodeji1@gmail.com",
    subject: `New Price Inquiry - ${inquiry.product} from ${inquiry.name}`,
    text: emailContent,
  };

  await transporter.sendMail(mailOptions);
}

// Email function for contact messages
async function sendContactMessageEmail(message: any) {
  // Create transporter using environment variables for email credentials
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT || "587"),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  const emailContent = `
New Contact Message Received

Name: ${message.name}
Email: ${message.email}
Company: ${message.company || 'Not provided'}
Message: ${message.message}

Please follow up with this customer promptly.

Best regards,
Ubuntu Harvests System
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER || "noreply@ubuntuharvest.com",
    to: "ubuntuharvests@gmail.com",
    cc: "ganiyuayodeji1@gmail.com",
    subject: `New Contact Message from ${message.name}`,
    text: emailContent,
  };

  await transporter.sendMail(mailOptions);
}
