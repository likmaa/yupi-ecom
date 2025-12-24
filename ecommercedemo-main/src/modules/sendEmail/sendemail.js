
import {
    sendOrderNotification,
    sendUserCreationEmail,
    sendForgotPasswordEmail,
    sendEmail,
} from "../../helper/sendEmailService.js";


/**
 * POST /api/email/send
 * {
 *   "type": "order|user|forgot|custom",
 *   "userEmail": "...",
 *   "adminEmail": "...",
 *   "orderDetails": {...},
 *   "userName": "...",
 *   "resetLink": "...",
 *   "to": "...",
 *   "subject": "...",
 *   "html": "...",
 *   "text": "..."
 * }
 */
const sendEmailNotice = async (req, res) => {
    try {
        const { type } = req.body;

        if (type === "order") {
            await sendOrderNotification({
                userEmail: req.body.userEmail,
                adminEmail: req.body.adminEmail,
                orderDetails: req.body.orderDetails,
            });
            return res.json({ message: "Order notification sent" });
        }

        if (type === "user") {
            await sendUserCreationEmail({
                userEmail: req.body.userEmail,
                userName: req.body.userName,
            });
            return res.json({ message: "User creation email sent" });
        }

        if (type === "forgot") {
            await sendForgotPasswordEmail({
                userEmail: req.body.userEmail,
                resetLink: req.body.resetLink,
            });
            return res.json({ message: "Forgot password email sent" });
        }

        if (type === "custom") {
            await sendEmail({
                to: req.body.to,
                subject: req.body.subject,
                html: req.body.html,
                text: req.body.text,
            });
            return res.json({ message: "Custom email sent" });
        }

        return res.status(400).json({ error: "Invalid email type" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export default sendEmailNotice;