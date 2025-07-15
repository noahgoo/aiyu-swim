import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { orderData } = await request.json();

    const companyNotificationEmail = "kimballberrett@gmail.com";
    const fromAddress = "onboarding@resend.dev"; // Use a known working address

    const itemsHtml = orderData.items
      .map(
        (item: {
          name: string;
          topSize: string;
          bottomSize: string;
          quantity: number;
          price: number;
        }) => `
      <p>
        <strong>${item.name}</strong><br>
        Top: ${item.topSize.toUpperCase()}, Bottom: ${item.bottomSize.toUpperCase()}<br>
        Quantity: ${item.quantity}<br>
        Price: ${(item.price * item.quantity).toFixed(2)}
      </p>
    `
      )
      .join("");

    console.log("Attempting to send customer email to:", orderData.email);
    // Email to the customer
    const customerEmailPromise = resend.emails.send({
      from: fromAddress,
      to: orderData.email,
      subject: `Your Aiyu Swim Order Confirmation #${orderData.orderNumber}`,
      html: `
        <h1>Thank you for your order!</h1>
        <p>Hi ${orderData.firstName},</p>
        <p>We've received your order and will process it shortly.</p>
        <h2>Order Details</h2>
        ${itemsHtml}
        <p><strong>Total:</strong> ${orderData.total.toFixed(2)}</p>
        <h2>Shipping Address</h2>
        <p>${orderData.address}</p>
        <p>${orderData.city}, ${orderData.state} ${orderData.zipCode}</p>
        <p>${orderData.country}</p>
      `,
    });

    // Email to the company
    const companyEmailPromise = resend.emails.send({
      from: fromAddress,
      to: companyNotificationEmail,
      subject: `New Order Received: #${orderData.orderNumber}`,
      html: `
          <h1>New Order Received</h1>
          <h2>Order Details</h2>
          <p><strong>Order Number:</strong> ${orderData.orderNumber}</p>
          <p><strong>Order Date:</strong> ${orderData.orderDate}</p>
          ${itemsHtml}
          <p><strong>Total:</strong> ${orderData.total.toFixed(2)}</p>
          
          <h2>Customer Information</h2>
          <p><strong>Name:</strong> ${orderData.firstName} ${orderData.lastName}</p>
          <p><strong>Email:</strong> ${orderData.email}</p>
          
          <h2>Shipping Address</h2>
          <p>${orderData.address}</p>
          <p>${orderData.city}, ${orderData.state} ${orderData.zipCode}</p>
          <p>${orderData.country}</p>
        `,
    });

    await Promise.all([customerEmailPromise, companyEmailPromise]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Error sending email" }, { status: 500 });
  }
}
