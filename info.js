export async function onRequestGet() {
  const info = {
    name: "Sidh Farm House Wedding & Banquet",
    tagline: "Where love stories become timeless memories.",
    phone: "+91 98765 15646",
    whatsapp: "https://wa.me/919876515646",
    owner: { name: "Dr. Yogesh", role: "Owner & Manager", available: "24 hours" },
    address: {
      line1: "Gali No. 6, Panchi Vihar, Pink City",
      line2: "Devla, Greater Noida",
      state: "Uttar Pradesh", pincode: "201306", country: "India",
    },
    hours: { everyday: "Open 24 hours — enquiries and bookings accepted round the clock" },
    venues: [
      { name: "Grand Ballroom", capacity: "500+", type: "Weddings & Large Receptions" },
      { name: "Lawn & Garden", capacity: "300+", type: "Open Air Celebrations" },
      { name: "Banquet Hall",  capacity: "200",  type: "Intimate & Corporate Events" },
      { name: "Farm Area",     capacity: "400+", type: "Themed & Rustic Events" },
    ],
    events: ["Wedding Ceremonies", "Reception Parties", "Sangeet Night", "Haldi & Mehendi", "Engagement Functions", "Birthday Celebrations", "Corporate Events", "Ring Ceremonies"],
    features: ["Floral Decoration", "Multi-Cuisine Catering", "Sound & Lighting", "Photography & Video", "Ample Parking", "Guest Accommodation", "Dedicated Event Manager"],
  };
  return new Response(JSON.stringify(info, null, 2), {
    status: 200,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}
