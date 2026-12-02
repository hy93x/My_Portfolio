import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Escape user input before inserting it into HTML
const escapeHTML = (value = "") => {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
};

app.post("/api/contact", async (req, res) => {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "Please fill in all required fields."
        });
    }

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `New Message: ${subject || "Portfolio Contact"} - from ${name}`,

            html: `
                <h2>New Portfolio Message</h2>
                <p><b>Name:</b> ${escapeHTML(name)}</p>
                <p><b>Email:</b> ${escapeHTML(email)}</p>
                <p><b>Phone:</b> ${escapeHTML(phone || "Not provided")}</p>
                <p><b>Subject:</b> ${escapeHTML(subject || "No subject")}</p>
                <p><b>Message:</b></p>
                <p>${escapeHTML(message).replace(/\n/g, "<br>")}</p>
            `
        });

        return res.status(200).json({
            message: "Message sent successfully! I will reply soon."
        });

    } catch (error) {
        console.error("Email Error:", error);

        return res.status(500).json({
            message: "Failed to send email. Please try again."
        });
    }
});



const PORT = process.env.PORT || 7000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
