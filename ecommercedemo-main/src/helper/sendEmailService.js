import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST, // e.g. smtp.gmail.com
    port: process.env.SMTP_PORT, // e.g. 465 or 587
    secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

/**
 * Send an email
 * @param {Object} options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - Email HTML content
 * @param {string} [options.text] - Email plain text content
 * @returns {Promise}
 */
export async function sendEmail({ to, subject, html, text }) {
    return transporter.sendMail({
        from: `"YupiGlobal" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html,
        text,
    });
}

// Helper for order placed notification
export async function sendOrderNotification({ userEmail, adminEmail, orderDetails }) {
    const subject = "Order Placed Successfully";
    const html = `<h2>Your order has been placed!</h2>
    <p>Order Details:</p>
    <pre>${JSON.stringify(orderDetails, null, 2)}</pre>`;

    // Send to user
    await sendEmail({ to: userEmail, subject, html });

    // Send to admin
    if (adminEmail) {
        await sendEmail({ to: adminEmail, subject: "New Order Placed", html });
    }
}

// Helper for user creation notification
export async function sendUserCreationEmail({ userEmail, userName }) {
    const subject = "Welcome to Yupi Global!";
    const html = `<h2>Hello ${userName},</h2>
    <p>Your account has been created successfully.</p>`;
    await sendEmail({ to: userEmail, subject, html });
}

// Helper for forgot password link
export async function sendForgotPasswordEmail({ userEmail, resetLink }) {
    const subject = "Reset Your Password";
    const html = `<h2>Password Reset Request</h2>
    <p>Click the link below to reset your password:</p>
    <a href="${resetLink}">${resetLink}</a>`;
    await sendEmail({ to: userEmail, subject, html });
}