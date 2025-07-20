import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const alertData = await request.json();
    
    if (alertData.type !== 'inventory_error') {
      return NextResponse.json({ error: "Invalid alert type" }, { status: 400 });
    }

    const {
      sessionId,
      error,
      items,
      totalAmount,
      customerEmail,
      customerName,
      timestamp
    } = alertData;

    // Format items for email
    const itemsHtml = items
      .map((item: { quantity: number; topSize?: string; bottomSize?: string }) => {
        const sizes = [];
        if (item.topSize) sizes.push(`Top: ${item.topSize.toUpperCase()}`);
        if (item.bottomSize) sizes.push(`Bottom: ${item.bottomSize.toUpperCase()}`);
        
        const sizeInfo = sizes.length > 0 ? sizes.join(', ') : 'No size information available';
        
        return `
          <li>
            <strong>Quantity:</strong> ${item.quantity}<br>
            <strong>Sizes:</strong> ${sizeInfo}
          </li>
        `;
      })
      .join('');

    // Send alert email to company
    await resend.emails.send({
      from: "hello@aiyuswim.com",
      to: ["hello@aiyuswim.com"],
      subject: `🚨 URGENT: Inventory Update Failed - Order #${sessionId.slice(-8)}`,
      html: `
        <h1 style="color: #CA2128;">🚨 Inventory Update Failed</h1>
        
        <p><strong>A customer's payment succeeded, but we couldn't update inventory. Immediate action required!</strong></p>
        
        <h2>Customer Information:</h2>
        <ul>
          <li><strong>Name:</strong> ${customerName}</li>
          <li><strong>Email:</strong> ${customerEmail}</li>
          <li><strong>Order Total:</strong> $${totalAmount.toFixed(2)}</li>
          <li><strong>Session ID:</strong> ${sessionId}</li>
          <li><strong>Time:</strong> ${new Date(timestamp).toLocaleString()}</li>
        </ul>
        
        <h2>Items That Failed to Update:</h2>
        <ul>
          ${itemsHtml}
        </ul>
        
        <h2>Error Details:</h2>
        <p style="background: #f5f5f5; padding: 10px; border-left: 4px solid #CA2128;">
          ${error}
        </p>
        
        <h2>Action Required:</h2>
        <ol>
          <li><strong>Check Supabase inventory table</strong> for current stock levels</li>
          <li><strong>Manually adjust inventory</strong> if needed</li>
          <li><strong>Contact customer</strong> if we cannot fulfill their order</li>
          <li><strong>Review recent orders</strong> for potential overselling</li>
        </ol>
        
        <p><strong>The customer has already received their confirmation email and believes their order is complete.</strong></p>
        
        <hr>
        <p style="font-size: 12px; color: #666;">
          This alert was generated automatically by the Aiyu Swim webhook system.
        </p>
      `,
    });

    console.log(`Inventory alert email sent for session ${sessionId}`);
    
    return NextResponse.json({ 
      success: true, 
      message: "Alert email sent successfully" 
    });
    
  } catch (error) {
    console.error("Error sending alert email:", error);
    return NextResponse.json(
      { error: "Failed to send alert email" }, 
      { status: 500 }
    );
  }
}