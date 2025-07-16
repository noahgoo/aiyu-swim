import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { orderData } = await request.json();

    // TEMPORARY: Using account owner's email until domain is verified
    const companyNotificationEmail = "aiyuswim@gmail.com"; // Account owner's email
    const fromAddress = "onboarding@resend.dev"; // Temporary - change to orders@aiyuswim.com after domain verification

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
    
    // For now, only send company notification until domain is verified
    // Customer email will fail since it's not the account owner's email
    
    // Email to the company (this will work)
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
          
          <p><em>Note: Customer confirmation email not sent until domain verification is complete.</em></p>
        `,
    });

    // Try to send customer email, but expect it to fail for now
    let customerEmailResult = null;
    try {
      customerEmailResult = await resend.emails.send({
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
      console.log("Customer email sent successfully");
    } catch (customerEmailError) {
      console.log("Customer email failed (expected until domain verification):", customerEmailError);
    }

    await companyEmailPromise;
    console.log("Company notification sent successfully");

    return NextResponse.json({ 
      success: true,
      companyEmailSent: true,
      customerEmailSent: !!customerEmailResult,
      note: "Customer emails will work once aiyuswim.com domain is verified in Resend"
    });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Error sending email" }, { status: 500 });
  }
}
