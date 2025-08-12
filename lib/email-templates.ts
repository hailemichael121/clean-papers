export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  content: string;
  variables: string[];
  type:
    | "order_confirmation"
    | "shipping_notification"
    | "welcome"
    | "password_reset"
    | "low_stock_alert"
    | "custom";
}

export const emailTemplates: EmailTemplate[] = [
  {
    id: "1",
    name: "Order Confirmation",
    subject: "Order Confirmation - #{orderId}",
    content: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #333; margin: 0;">Clean Papers</h1>
          <p style="color: #666; margin: 5px 0;">Premium Paper Products</p>
        </div>
        
        <div style="padding: 30px 20px;">
          <h2 style="color: #333;">Thank you for your order!</h2>
          <p>Dear {customerName},</p>
          <p>We've received your order and are preparing it for shipment. Here are the details:</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Order Details</h3>
            <p><strong>Order ID:</strong> #{orderId}</p>
            <p><strong>Order Date:</strong> {orderDate}</p>
            <p><strong>Total Amount:</strong> ETB {totalAmount}</p>
          </div>
          
          <h3>Shipping Address</h3>
          <p>{shippingAddress}</p>
          
          <p>We'll send you another email when your order ships. If you have any questions, please contact us at info@cleanpapers.et</p>
          
          <p>Thank you for choosing Clean Papers!</p>
        </div>
        
        <div style="background-color: #333; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0;">© 2024 Clean Papers. All rights reserved.</p>
        </div>
      </div>
    `,
    variables: [
      "customerName",
      "orderId",
      "orderDate",
      "totalAmount",
      "shippingAddress",
    ],
    type: "order_confirmation",
  },
  {
    id: "2",
    name: "Shipping Notification",
    subject: "Your order #{orderId} has shipped!",
    content: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #333; margin: 0;">Clean Papers</h1>
          <p style="color: #666; margin: 5px 0;">Premium Paper Products</p>
        </div>
        
        <div style="padding: 30px 20px;">
          <h2 style="color: #333;">Your order is on its way!</h2>
          <p>Dear {customerName},</p>
          <p>Great news! Your order has been shipped and is on its way to you.</p>
          
          <div style="background-color: #e8f5e8; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Shipping Details</h3>
            <p><strong>Order ID:</strong> #{orderId}</p>
            <p><strong>Tracking Number:</strong> {trackingNumber}</p>
            <p><strong>Estimated Delivery:</strong> {estimatedDelivery}</p>
          </div>
          
          <p>You can track your package using the tracking number above. If you have any questions, please contact us at info@cleanpapers.et</p>
          
          <p>Thank you for your business!</p>
        </div>
        
        <div style="background-color: #333; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0;">© 2024 Clean Papers. All rights reserved.</p>
        </div>
      </div>
    `,
    variables: [
      "customerName",
      "orderId",
      "trackingNumber",
      "estimatedDelivery",
    ],
    type: "shipping_notification",
  },
  {
    id: "3",
    name: "Welcome Email",
    subject: "Welcome to Clean Papers!",
    content: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #333; margin: 0;">Welcome to Clean Papers!</h1>
          <p style="color: #666; margin: 5px 0;">Premium Paper Products</p>
        </div>
        
        <div style="padding: 30px 20px;">
          <h2 style="color: #333;">Welcome aboard, {customerName}!</h2>
          <p>Thank you for joining Clean Papers. We're excited to have you as part of our community!</p>
          
          <div style="background-color: #f0f8ff; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0;">What's Next?</h3>
            <ul>
              <li>Browse our extensive catalog of premium paper products</li>
              <li>Take advantage of bulk pricing for business orders</li>
              <li>Enjoy fast and reliable delivery across Ethiopia</li>
              <li>Get expert advice from our paper specialists</li>
            </ul>
          </div>
          
          <p>If you have any questions or need assistance, don't hesitate to reach out to us at info@cleanpapers.et</p>
          
          <p>Happy shopping!</p>
        </div>
        
        <div style="background-color: #333; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0;">© 2024 Clean Papers. All rights reserved.</p>
        </div>
      </div>
    `,
    variables: ["customerName"],
    type: "welcome",
  },
  {
    id: "4",
    name: "Low Stock Alert",
    subject: "Low Stock Alert - {productName}",
    content: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #fff3cd; padding: 20px; text-align: center;">
          <h1 style="color: #856404; margin: 0;">⚠️ Low Stock Alert</h1>
          <p style="color: #856404; margin: 5px 0;">Clean Papers Inventory System</p>
        </div>
        
        <div style="padding: 30px 20px;">
          <h2 style="color: #856404;">Stock Running Low</h2>
          <p>The following product is running low on stock:</p>
          
          <div style="background-color: #fff3cd; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #856404;">Product Details</h3>
            <p><strong>Product:</strong> {productName}</p>
            <p><strong>Current Stock:</strong> {currentStock} units</p>
            <p><strong>Minimum Stock:</strong> {minStock} units</p>
            <p><strong>Recommended Reorder:</strong> {reorderQuantity} units</p>
          </div>
          
          <p>Please consider restocking this item to avoid stockouts.</p>
          
          <p>This is an automated alert from your inventory management system.</p>
        </div>
        
        <div style="background-color: #333; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0;">© 2024 Clean Papers. All rights reserved.</p>
        </div>
      </div>
    `,
    variables: ["productName", "currentStock", "minStock", "reorderQuantity"],
    type: "low_stock_alert",
  },
];

export const renderEmailTemplate = (
  template: EmailTemplate,
  variables: Record<string, string>
): string => {
  let renderedContent = template.content;
  let renderedSubject = template.subject;

  // Replace variables in content
  template.variables.forEach((variable) => {
    const value = variables[variable] || `{${variable}}`;
    renderedContent = renderedContent.replace(
      new RegExp(`{${variable}}`, "g"),
      value
    );
  });

  // Replace variables in subject
  template.variables.forEach((variable) => {
    const value = variables[variable] || `{${variable}}`;
    renderedSubject = renderedSubject.replace(
      new RegExp(`{${variable}}`, "g"),
      value
    );
  });

  return renderedContent;
};

export const sendEmail = async (
  to: string,
  template: EmailTemplate,
  variables: Record<string, string>
) => {
  const renderedContent = renderEmailTemplate(template, variables);
  const renderedSubject = template.subject.replace(
    /{(\w+)}/g,
    (match, variable) => variables[variable] || match
  );

  // In a real application, you would integrate with an email service like:
  // - SendGrid
  // - Mailgun
  // - AWS SES
  // - Nodemailer with SMTP

  console.log("Sending email:", {
    to,
    subject: renderedSubject,
    html: renderedContent,
  });

  // Simulate email sending
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, messageId: `msg_${Date.now()}` });
    }, 1000);
  });
};
