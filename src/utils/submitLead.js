// src/utils/submitLead.js
// GeM landing page -> CRM  (service-query endpoint)

const CRM_URL =
  "https://legalpapers.konceptsoftwaresolutions.com/leadRoutes/service-query";

// 👈 GeM landing ka final domain yahan daalna (enquiry_page isi se banta hai)
const SITE_URL = "https://gem-landing.vercel.app";

// 👈 Ye slug guess hai. matchedService "Service Query" aaye to isse badal ke try karna
const SLUG = "gem-registration";

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export async function submitLeadToCrm(form) {
  const payload = {
    customer_name: form.name.trim(),
    customer_email: form.email.trim(),
    customer_phone: form.phone, // sirf 10 digit
    customer_state: form.state || "",
    customer_business_type: form.businessType || "",
    customer_business_activity: form.natureOfBusiness || "",
    customer_pan_number: form.pan || "",
    enquiry_page: `${SITE_URL}/${SLUG}`, // CRM mein service isi se decide hoti hai
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(CRM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(payload).toString(),
      signal: controller.signal,
    });

    const text = await res.text();

    // Test ke time Console mein poora response dikhega
    console.log("CRM response:", res.status, text);

    if (!res.ok) {
      console.error("CRM rejected lead:", res.status, text);
      return { ok: false, status: res.status, error: text };
    }

    // Success: {"message":"Lead created successfully","leadId":"...","matchedService":"..."}
    let data = {};
    try {
      data = JSON.parse(text);
    } catch {
      // response JSON nahi hai to bhi 200 ko success maanenge
    }

    if (data.matchedService === "Service Query") {
      console.warn(
        `CRM ne slug match nahi kiya (matchedService = "Service Query"). Slug check karo: ${SLUG}`
      );
    }

    return { ok: true, matchedService: data.matchedService };
  } catch (err) {
    console.error("CRM request failed:", err);
    return { ok: false, timeout: err.name === "AbortError", error: err };
  } finally {
    clearTimeout(timer);
  }
}