export async function onRequestPost(context) {
  let body;
  try { body = await context.request.json(); }
  catch { return json({ success: false, error: "Invalid JSON." }, 400); }
  const { name, phone, event_type, event_date, guests, notes } = body;
  if (!name || String(name).trim().length < 2) return json({ success: false, error: '"name" is required.' }, 422);
  if (!phone || !/^\+?[\d\s\-]{7,15}$/.test(String(phone).trim())) return json({ success: false, error: '"phone" must be valid.' }, 422);
  const booking = {
    id: crypto.randomUUID(), timestamp: new Date().toISOString(),
    contact: { name: name.trim(), phone: String(phone).trim() },
    event_type: event_type ? String(event_type).trim() : null,
    event_date: event_date ? String(event_date).trim() : null,
    guests:     guests     ? String(guests).trim()     : null,
    notes:      notes      ? String(notes).trim()      : null,
  };
  const hook = context.env?.BOOKING_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: [
            "💍 New Booking Enquiry — Sidh Farm House",
            "─────────────────────────────────────",
            `ID:         ${booking.id}`,
            `Timestamp:  ${booking.timestamp}`,
            `Name:       ${booking.contact.name}`,
            `Phone:      ${booking.contact.phone}`,
            ...(booking.event_type ? [`Event:      ${booking.event_type}`] : []),
            ...(booking.event_date ? [`Date:       ${booking.event_date}`] : []),
            ...(booking.guests     ? [`Guests:     ${booking.guests}`]     : []),
            ...(booking.notes      ? [`Notes:      ${booking.notes}`]      : []),
          ].join("\n"),
          booking,
        }),
      });
    } catch(e) { console.error(e.message); }
  }
  return json({ success: true, message: "Enquiry received! Our team will contact you shortly to discuss your event.", bookingId: booking.id }, 201);
}
export async function onRequestOptions() { return new Response(null, { status: 204, headers: cors() }); }
function json(d, s=200) { return new Response(JSON.stringify(d), { status:s, headers:{"Content-Type":"application/json",...cors()} }); }
function cors() { return {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"}; }
