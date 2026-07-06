// scripts/trigger-razorpay-webhook.mjs
//
// Usage:
//   RAZORPAY_WEBHOOK_SECRET=your_secret node scripts/trigger-razorpay-webhook.mjs <workflowId>
//
// Simulates what Razorpay's servers send to your webhook endpoint, signed
// exactly the way Razorpay signs real events, so your signature
// verification logic gets exercised for real — the direct equivalent of
// `razorpay trigger payment_intent.succeeded`.

import crypto from "crypto";

const workflowId = process.argv[2];
const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
const port = process.env.PORT || 3000;

if (!workflowId) {
  console.error(
    "Usage: node scripts/trigger-razorpay-webhook.mjs <workflowId>",
  );
  process.exit(1);
}

if (!webhookSecret) {
  console.error(
    "Set RAZORPAY_WEBHOOK_SECRET in your environment before running this.",
  );
  process.exit(1);
}

const payload = {
  entity: "event",
  account_id: "acc_test_local",
  event: "payment.captured",
  contains: ["payment"],
  payload: {
    payment: {
      entity: {
        id: `pay_test_${Date.now()}`,
        entity: "payment",
        amount: 50000, // in paise, i.e. ₹500.00
        currency: "INR",
        status: "captured",
        order_id: `order_test_${Date.now()}`,
        method: "card",
        captured: true,
        email: "test@example.com",
        contact: "+919999999999",
        created_at: Math.floor(Date.now() / 1000),
      },
    },
  },
  created_at: Math.floor(Date.now() / 1000),
};

const rawBody = JSON.stringify(payload);

const signature = crypto
  .createHmac("sha256", webhookSecret)
  .update(rawBody)
  .digest("hex");

const url = `http://localhost:${port}/api/webhooks/razorpay?workflowId=${workflowId}`;

const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-razorpay-signature": signature,
    "x-razorpay-event-id": `evt_test_${Date.now()}`,
  },
  body: rawBody,
});

console.log(`POST ${url}`);
console.log(`Status: ${response.status}`);
console.log(await response.text());
