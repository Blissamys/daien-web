import { Resend } from "resend";
import type { PaidOrder } from "@/lib/order-store";

const resendApiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.RESEND_FROM_EMAIL;
const adminEmail = process.env.ORDER_NOTIFICATION_EMAIL;

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function sendOrderEmails(order: PaidOrder): Promise<"sent" | "skipped"> {
  if (!resend || !fromEmail) return "skipped";

  const amount =
    order.amountTotal !== null
      ? `${(order.amountTotal / 100).toFixed(2)} ${order.currency?.toUpperCase() ?? ""}`.trim()
      : "N/A";

  if (order.customerEmail) {
    await resend.emails.send({
      from: fromEmail,
      to: order.customerEmail,
      subject: "Daneenon Order Confirmation",
      html: `
        <p>Thank you for your order.</p>
        <p><strong>Order ID:</strong> ${order.checkoutSessionId}</p>
        <p><strong>Amount:</strong> ${amount}</p>
        <p>Your Daneenon team will contact you with shipping updates.</p>
      `
    });
  }

  if (adminEmail) {
    await resend.emails.send({
      from: fromEmail,
      to: adminEmail,
      subject: "New Daneenon Paid Order",
      html: `
        <p>A new paid order has been received.</p>
        <p><strong>Order ID:</strong> ${order.checkoutSessionId}</p>
        <p><strong>Customer:</strong> ${order.customerEmail ?? "N/A"}</p>
        <p><strong>Amount:</strong> ${amount}</p>
      `
    });
  }

  return "sent";
}
