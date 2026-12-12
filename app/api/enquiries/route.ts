import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { sendEnquiryNotification } from "@/lib/email/notifications";
import { checkRateLimit } from "@/lib/utilities/rate-limit";
import { contactSchema, enquirySchema } from "@/lib/validation/enquiry";

function generateReferenceNumber(): string {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `RQZ-${datePart}-${randomPart}`;
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many enquiry submissions from this address. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const kind = body.kind === "contact" ? "contact" : "quote";
    const referenceNumber = generateReferenceNumber();

    if (kind === "contact") {
      const parsed = contactSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: "Please review the highlighted fields.",
            issues: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }

      if (parsed.data.website) {
        return NextResponse.json({ referenceNumber, ok: true }, { status: 200 });
      }

      const supabase = getSupabaseAdmin();
      if (!supabase) {
        return NextResponse.json(
          {
            error:
              "Enquiry storage is not yet configured (missing Supabase environment variables). Please email assist@riqzorashipping.com directly.",
            referenceNumber,
          },
          { status: 503 }
        );
      }

      const { error: dbError } = await supabase.from("enquiries").insert({
        reference_number: referenceNumber,
        enquiry_kind: "contact",
        full_name: parsed.data.fullName,
        company_name: parsed.data.companyName || null,
        email: parsed.data.email,
        service_type: parsed.data.subject,
        cargo_description: parsed.data.message,
        status: "New",
      });

      if (dbError) {
        return NextResponse.json(
          { error: "Unable to record your message at this time." },
          { status: 500 }
        );
      }

      const emailResult = await sendEnquiryNotification({
        referenceNumber,
        enquiryKind: "contact",
        fullName: parsed.data.fullName,
        companyName: parsed.data.companyName,
        email: parsed.data.email,
        serviceType: parsed.data.subject,
        cargoDescription: parsed.data.message,
      });

      return NextResponse.json(
        {
          ok: true,
          referenceNumber,
          emailSent: emailResult.sent,
        },
        { status: 201 }
      );
    }

    // Quote enquiry
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please review the required quotation fields.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ referenceNumber, ok: true }, { status: 200 });
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Enquiry database is not yet configured (missing Supabase environment variables). Please email assist@riqzorashipping.com directly.",
          referenceNumber,
        },
        { status: 503 }
      );
    }

    const { error: dbError } = await supabase.from("enquiries").insert({
      reference_number: referenceNumber,
      enquiry_kind: "quote",
      full_name: parsed.data.fullName,
      company_name: parsed.data.companyName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      service_type: parsed.data.serviceType,
      origin_city: parsed.data.originCity,
      origin_country: parsed.data.originCountry,
      destination_city: parsed.data.destinationCity,
      destination_country: parsed.data.destinationCountry,
      cargo_description: parsed.data.cargoDescription,
      cargo_weight: parsed.data.cargoWeight || null,
      cargo_dimensions: parsed.data.cargoDimensions || null,
      container_type: parsed.data.containerType || null,
      expected_shipping_date: parsed.data.expectedShippingDate || null,
      additional_instructions: parsed.data.additionalInstructions || null,
      status: "New",
    });

    if (dbError) {
      return NextResponse.json(
        { error: "Unable to save quotation enquiry at this time." },
        { status: 500 }
      );
    }

    const emailResult = await sendEnquiryNotification({
      referenceNumber,
      enquiryKind: "quote",
      fullName: parsed.data.fullName,
      companyName: parsed.data.companyName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      serviceType: parsed.data.serviceType,
      originCity: parsed.data.originCity,
      originCountry: parsed.data.originCountry,
      destinationCity: parsed.data.destinationCity,
      destinationCountry: parsed.data.destinationCountry,
      cargoDescription: parsed.data.cargoDescription,
      cargoWeight: parsed.data.cargoWeight,
      cargoDimensions: parsed.data.cargoDimensions,
      containerType: parsed.data.containerType,
      expectedShippingDate: parsed.data.expectedShippingDate,
      additionalInstructions: parsed.data.additionalInstructions,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceNumber,
        emailSent: emailResult.sent,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
