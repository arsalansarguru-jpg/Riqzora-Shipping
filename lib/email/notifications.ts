import { Resend } from "resend";

export interface EnquiryEmailPayload {
  referenceNumber: string;
  enquiryKind: "quote" | "contact";
  fullName: string;
  companyName?: string;
  email: string;
  phone?: string;
  serviceType: string;
  originCity?: string;
  originCountry?: string;
  destinationCity?: string;
  destinationCountry?: string;
  cargoDescription: string;
  cargoWeight?: string;
  cargoDimensions?: string;
  containerType?: string;
  expectedShippingDate?: string;
  additionalInstructions?: string;
}

export async function sendEnquiryNotification(
  payload: EnquiryEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY is not configured" };
  }

  const fromAddress =
    process.env.EMAIL_FROM || "Riqzora Shipping <onboarding@resend.dev>";
  const toAddress =
    process.env.ENQUIRY_RECIPIENT_EMAIL || "assist@riqzorashipping.com";

  const resend = new Resend(apiKey);

  const lines = [
    `Reference: ${payload.referenceNumber}`,
    `Type: ${payload.enquiryKind === "quote" ? "Quote Request" : "General Contact"}`,
    `Full Name: ${payload.fullName}`,
    payload.companyName ? `Company: ${payload.companyName}` : null,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    `Service: ${payload.serviceType}`,
    payload.originCity || payload.originCountry
      ? `Origin: ${payload.originCity || ""}, ${payload.originCountry || ""}`
      : null,
    payload.destinationCity || payload.destinationCountry
      ? `Destination: ${payload.destinationCity || ""}, ${payload.destinationCountry || ""}`
      : null,
    `Details / Cargo: ${payload.cargoDescription}`,
    payload.cargoWeight ? `Cargo Weight: ${payload.cargoWeight}` : null,
    payload.cargoDimensions
      ? `Cargo Dimensions: ${payload.cargoDimensions}`
      : null,
    payload.containerType ? `Container Type: ${payload.containerType}` : null,
    payload.expectedShippingDate
      ? `Expected Shipping Date: ${payload.expectedShippingDate}`
      : null,
    payload.additionalInstructions
      ? `Additional Instructions: ${payload.additionalInstructions}`
      : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: payload.email,
      subject: `[${payload.referenceNumber}] New ${payload.serviceType} Enquiry — ${payload.fullName}`,
      text: lines,
    });

    if (error) {
      return { sent: false, reason: error.message };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "Email send failed",
    };
  }
}
