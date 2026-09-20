import config from "../../config";
import { getBkashIdToken } from "../../lib/bkash";

const bookAppointment = async () => {
  const bkashIdToken = await getBkashIdToken();
  if (!bkashIdToken) {
    throw new Error("No Bkash Access Token Failed!");
  }
  const bkashCreatePaymentResponse = await fetch(
    `${config.bkash_base_url}/tokenized/checkout/create`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: bkashIdToken,
        "x-app-key": config.bkash_app_key,
      },
      body: JSON.stringify({
        mode: "0011",
        payerReference: "01723888888",
        callbackURL: `${config.bkash_callback_url}/book-appointment/payment/callback`,
        amount: "12",
        currency: "BDT",
        intent: "sale",
        merchantInvoiceNumber: "Inv3",
      }),
    },
  );
  const bkashCreatePaymentResult = await bkashCreatePaymentResponse.json();
  if (!bkashCreatePaymentResponse.ok) {
    throw new Error(
      `Failed to create Bkash payment: ${bkashCreatePaymentResult.message}`,
    );
  }
  return bkashCreatePaymentResult;
};

const bookAppointmentCallback = async (query: Record<string, any>) => {
  const paymentId = query.paymentID;
  if (!paymentId) {
    throw new Error("Payment Id Missing!");
  }
  const status = query.status;
  if (!status) {
    throw new Error("Payment Status is Missing!");
  }
  const bkashIdToken = await getBkashIdToken();
  if (!bkashIdToken) {
    throw new Error("No Bkash Access Token Found!");
  }
  const bkashExecutePaymentResponse = await fetch(
    `${config.bkash_base_url}/tokenized/checkout/execute`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: bkashIdToken,
        "x-app-key": config.bkash_app_key,
      },
      body: JSON.stringify({
        paymentID: paymentId,
      }),
    },
  );
  const bkashExecutePaymentResult = await bkashExecutePaymentResponse.json();
  // if (!bkashExecutePaymentResponse.ok) {
  //   throw new Error(
  //     `Failed to execute Bkash payment: ${bkashExecutePaymentResult.message}`,
  //   );
  // }
  if (status === "success") {
    return {
      bkashExecutePaymentResult,
      redirectUrl: `${config.frontend_url}/dashboard/my-appointments?status=success`,
    };
  }
  if (status === "failure") {
    return {
      bkashExecutePaymentResult,
      redirectUrl: `${config.frontend_url}/dashboard/my-appointments?status=failure`,
    };
  }
  if (status === "cancel") {
    return {
      bkashExecutePaymentResult,
      redirectUrl: `${config.frontend_url}/dashboard/my-appointments?status=cancel`,
    };
  }
  return {
    bkashExecutePaymentResult,
    redirectUrl: `${config.frontend_url}/dashboard/my-appointments`,
  };
};

export const AppointmentService = {
  bookAppointment,
  bookAppointmentCallback,
};
