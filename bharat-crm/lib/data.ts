export const currentUser = {
  id: "u1",
  name: "Rajesh Sharma",
  role: "owner" as const,
  business: "Sharma Steel Industries",
  phone: "+91 98765 43210",
  email: "rajesh@sharmasteel.com",
  city: "Mumbai",
  state: "Maharashtra",
  gstin: "27AABCS1429B1ZB",
  avatar: "RS",
  plan: "Growth",
}

export const teamMembers = [
  { id: "u2", name: "Ravi Kumar", role: "salesperson", phone: "+91 98765 43211", email: "ravi@sharmasteel.com", avatar: "RK", city: "Mumbai", status: "active", leadsAssigned: 38, callsToday: 14, dealsWon: 12, pointsThisWeek: 520, joinedAt: "2025-06-01" },
  { id: "u3", name: "Priya Shah", role: "salesperson", phone: "+91 98765 43212", email: "priya@sharmasteel.com", avatar: "PS", city: "Mumbai", status: "active", leadsAssigned: 22, callsToday: 9, dealsWon: 9, pointsThisWeek: 410, joinedAt: "2025-08-15" },
  { id: "u4", name: "Amit Joshi", role: "team_lead", phone: "+91 98765 43213", email: "amit@sharmasteel.com", avatar: "AJ", city: "Pune", status: "active", leadsAssigned: 0, callsToday: 5, dealsWon: 7, pointsThisWeek: 340, joinedAt: "2025-04-01" },
  { id: "u5", name: "Sunita Mehta", role: "accountant", phone: "+91 98765 43214", email: "sunita@sharmasteel.com", avatar: "SM", city: "Mumbai", status: "pending", leadsAssigned: 0, callsToday: 0, dealsWon: 0, pointsThisWeek: 0, joinedAt: "2026-05-18" },
]

export const leads = [
  { id: "l1", name: "Ramesh Gupta", phone: "+91 99001 21001", email: "ramesh@guptaenterprises.com", company: "Gupta Enterprises", city: "Mumbai", state: "Maharashtra", location: "India", stage: "HOT", source: "IndiaMart", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Manufacturing", requirement: "MS Steel Pipes 500kg monthly supply", value: 125000, tags: ["High Value", "Bulk Order", "Monthly Contract"], aiScore: 87, lastContacted: "2026-05-19", nextFollowup: "2026-05-20", createdAt: "2026-05-15", notes: "Very interested. Ready to place order. Waiting for final pricing.", lossReason: null },
  { id: "l2", name: "Sanjay Verma", phone: "+91 99001 21002", email: "sanjay@vermatrading.com", company: "Verma Trading Co.", city: "Delhi", state: "Delhi", location: "India", stage: "WARM", source: "JustDial", assignedTo: "u3", assignedName: "Priya Shah", industry: "Trading", requirement: "Steel sheets for construction projects", value: 85000, tags: ["Construction", "Repeat Buyer"], aiScore: 64, lastContacted: "2026-05-18", nextFollowup: "2026-05-21", createdAt: "2026-05-14", notes: "Comparing prices with 2 other vendors. Need to offer competitive pricing.", lossReason: null },
  { id: "l3", name: "Meena Patel", phone: "+91 99001 21003", email: "meena@patelretail.com", company: "Patel Retail Pvt Ltd", city: "Ahmedabad", state: "Gujarat", location: "India", stage: "NEW", source: "Facebook Ad", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Retail", requirement: "Iron rods for shop renovation", value: 42000, tags: ["Small Order", "Retail"], aiScore: 45, lastContacted: null, nextFollowup: "2026-05-20", createdAt: "2026-05-19", notes: "First time inquiry from Facebook ad. Has not been contacted yet.", lossReason: null },
  { id: "l4", name: "Arjun Singh", phone: "+91 99001 21004", email: "arjun@singhconstructions.com", company: "Singh Constructions", city: "Pune", state: "Maharashtra", location: "India", stage: "CALLED", source: "WhatsApp Direct", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Construction", requirement: "TMT bars and structural steel for 5-floor building", value: 210000, tags: ["High Value", "Infrastructure"], aiScore: 72, lastContacted: "2026-05-18", nextFollowup: "2026-05-20", createdAt: "2026-05-13", notes: "Called once. Was busy. Said to call again after 2 days.", lossReason: null },
  { id: "l5", name: "Fatima Khan", phone: "+91 99001 21005", email: "fatima@khanexports.com", company: "Khan Exports Pvt Ltd", city: "Surat", state: "Gujarat", location: "India", stage: "HOT", source: "IndiaMart", assignedTo: "u3", assignedName: "Priya Shah", industry: "Manufacturing", requirement: "SS pipes for export to UAE — 2 tonne monthly", value: 350000, tags: ["High Value", "Export", "VIP"], aiScore: 91, lastContacted: "2026-05-19", nextFollowup: "2026-05-20", createdAt: "2026-05-16", notes: "VIP client. Export order. Needs GST invoice with IGST. Very serious buyer.", lossReason: null },
  { id: "l6", name: "Rohit Agarwal", phone: "+91 99001 21006", email: "rohit@agarwalpipes.com", company: "Agarwal Pipes & Fittings", city: "Ludhiana", state: "Punjab", location: "India", stage: "WARM", source: "JustDial", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Trading", requirement: "GI pipes and fittings — regular monthly supply", value: 95000, tags: ["Monthly Contract", "Punjab Market"], aiScore: 68, lastContacted: "2026-05-17", nextFollowup: "2026-05-21", createdAt: "2026-05-12", notes: "Price sensitive. Offered 3% discount. Thinking about it.", lossReason: null },
  { id: "l7", name: "Kavita Desai", phone: "+91 99001 21007", email: "kavita@desaitextiles.com", company: "Desai Textiles", city: "Surat", state: "Gujarat", location: "India", stage: "NEW", source: "Facebook Ad", assignedTo: "u3", assignedName: "Priya Shah", industry: "Fashion", requirement: "Steel racks for warehouse storage", value: 68000, tags: ["Warehouse", "Gujarat"], aiScore: 38, lastContacted: null, nextFollowup: "2026-05-21", createdAt: "2026-05-18", notes: "Clicked Facebook ad. Needs racks not standard steel. Check product catalog.", lossReason: null },
  { id: "l8", name: "Suresh Nair", phone: "+91 99001 21008", email: "suresh@nairbuilders.com", company: "Nair Builders & Developers", city: "Kochi", state: "Kerala", location: "India", stage: "HOT", source: "Reference", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Construction", requirement: "Complete structural steel package for residential project", value: 480000, tags: ["High Value", "South India", "VIP"], aiScore: 89, lastContacted: "2026-05-19", nextFollowup: "2026-05-20", createdAt: "2026-05-17", notes: "Reference from Ramesh Gupta. Very serious. Already requested quotation.", lossReason: null },
  { id: "l9", name: "Deepak Malhotra", phone: "+91 99001 21009", email: "deepak@malhotratrade.com", company: "Malhotra Trading House", city: "Jaipur", state: "Rajasthan", location: "India", stage: "WON", source: "IndiaMart", assignedTo: "u3", assignedName: "Priya Shah", industry: "Trading", requirement: "Angle iron and channels — quarterly supply", value: 165000, tags: ["Quarterly Contract", "Won"], aiScore: 95, lastContacted: "2026-05-15", nextFollowup: null, createdAt: "2026-05-01", notes: "Deal closed! Contract signed. First delivery scheduled for June 1.", lossReason: null },
  { id: "l10", name: "Ananya Krishnan", phone: "+91 99001 21010", email: "ananya@krishnainfra.com", company: "Krishna Infrastructure", city: "Chennai", state: "Tamil Nadu", location: "India", stage: "CALLED", source: "Google Ad", assignedTo: "u3", assignedName: "Priya Shah", industry: "Construction", requirement: "Steel for highway project — government tender", value: 780000, tags: ["Government", "High Value", "Tender"], aiScore: 76, lastContacted: "2026-05-18", nextFollowup: "2026-05-20", createdAt: "2026-05-11", notes: "Government project. Long procurement process. Need to be patient.", lossReason: null },
  { id: "l11", name: "Pawan Sharma", phone: "+91 99001 21011", email: "pawan@sharmafab.com", company: "Sharma Fabricators", city: "Kanpur", state: "Uttar Pradesh", location: "India", stage: "LOST", source: "JustDial", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Manufacturing", requirement: "Fabrication grade steel sheets", value: 78000, tags: [], aiScore: 20, lastContacted: "2026-05-10", nextFollowup: null, createdAt: "2026-05-05", notes: "Went to local competitor. They offered lower price.", lossReason: "Went to competitor" },
  { id: "l12", name: "Geeta Pandey", phone: "+91 99001 21012", email: "geeta@pandeyconst.com", company: "Pandey Construction Co", city: "Bhopal", state: "Madhya Pradesh", location: "India", stage: "WARM", source: "WhatsApp Direct", assignedTo: "u2", assignedName: "Ravi Kumar", industry: "Construction", requirement: "Binding wire and steel mesh", value: 45000, tags: ["MP Market"], aiScore: 55, lastContacted: "2026-05-16", nextFollowup: "2026-05-22", createdAt: "2026-05-10", notes: "Sent price list on WhatsApp. She is checking with her site engineer.", lossReason: null },
]

export const products = [
  { id: "p1", name: "MS Steel Pipes (1 inch)", sku: "MSP-001", unit: "kg", price: 65, gstRate: 18, hsnCode: "7306", category: "Pipes", stock: 5000, minOrderQty: 100 },
  { id: "p2", name: "TMT Bars Fe-500", sku: "TMT-500", unit: "kg", price: 58, gstRate: 18, hsnCode: "7214", category: "Bars", stock: 12000, minOrderQty: 500 },
  { id: "p3", name: "GI Pipes Heavy Duty", sku: "GIP-HD", unit: "piece", price: 850, gstRate: 18, hsnCode: "7306", category: "Pipes", stock: 500, minOrderQty: 10 },
  { id: "p4", name: "SS Sheet 304 Grade", sku: "SS-304", unit: "kg", price: 220, gstRate: 18, hsnCode: "7220", category: "Sheets", stock: 2000, minOrderQty: 50 },
  { id: "p5", name: "Iron Angle 50x50mm", sku: "IA-50", unit: "kg", price: 52, gstRate: 18, hsnCode: "7216", category: "Angles", stock: 8000, minOrderQty: 200 },
  { id: "p6", name: "ERW Pipes 2 inch", sku: "ERW-2", unit: "meter", price: 180, gstRate: 18, hsnCode: "7306", category: "Pipes", stock: 3000, minOrderQty: 50 },
  { id: "p7", name: "Hollow Section 40x40", sku: "HS-40", unit: "kg", price: 68, gstRate: 18, hsnCode: "7306", category: "Sections", stock: 4000, minOrderQty: 100 },
  { id: "p8", name: "Chequered Plate 6mm", sku: "CP-6", unit: "kg", price: 75, gstRate: 18, hsnCode: "7208", category: "Plates", stock: 1500, minOrderQty: 100 },
  { id: "p9", name: "Binding Wire 16 Gauge", sku: "BW-16", unit: "kg", price: 68, gstRate: 18, hsnCode: "7217", category: "Wire", stock: 6000, minOrderQty: 50 },
  { id: "p10", name: "Steel Mesh 4x4 inch", sku: "SM-44", unit: "sqft", price: 45, gstRate: 18, hsnCode: "7314", category: "Mesh", stock: 10000, minOrderQty: 100 },
]

export const invoices = [
  { id: "inv1", invoiceNo: "INV-2026-41", type: "invoice", leadId: "l9", customerName: "Deepak Malhotra", company: "Malhotra Trading House", city: "Jaipur", state: "Rajasthan", gstin: "08AABCM1429B1ZE", date: "2026-05-15", dueDate: "2026-05-22", status: "Paid", items: [{ productId: "p5", name: "Iron Angle 50x50mm", qty: 2000, unit: "kg", price: 52, gstRate: 18 }, { productId: "p6", name: "ERW Pipes 2 inch", qty: 200, unit: "meter", price: 180, gstRate: 18 }], subtotal: 140000, cgst: 12600, sgst: 12600, igst: 0, total: 165200, paidAmount: 165200, paidOn: "2026-05-17", notes: "First delivery — June 1. Thank you for your business!" },
  { id: "inv2", invoiceNo: "INV-2026-42", type: "invoice", leadId: "l5", customerName: "Fatima Khan", company: "Khan Exports Pvt Ltd", city: "Surat", state: "Gujarat", gstin: "24AABCK1429B1ZF", date: "2026-05-18", dueDate: "2026-05-25", status: "Overdue", items: [{ productId: "p4", name: "SS Sheet 304 Grade", qty: 1800, unit: "kg", price: 220, gstRate: 18 }], subtotal: 396000, cgst: 0, sgst: 0, igst: 71280, total: 467280, paidAmount: 0, paidOn: null, notes: "Export invoice — IGST applicable. Payment due URGENT." },
  { id: "inv3", invoiceNo: "QUO-2026-43", type: "quotation", leadId: "l4", customerName: "Arjun Singh", company: "Singh Constructions", city: "Pune", state: "Maharashtra", gstin: "", date: "2026-05-19", dueDate: "2026-05-26", status: "Pending", items: [{ productId: "p2", name: "TMT Bars Fe-500", qty: 2500, unit: "kg", price: 58, gstRate: 18 }, { productId: "p1", name: "MS Steel Pipes", qty: 500, unit: "kg", price: 65, gstRate: 18 }], subtotal: 177500, cgst: 15975, sgst: 15975, igst: 0, total: 209450, paidAmount: 0, paidOn: null, notes: "Quotation valid for 7 days. Prices subject to change." },
  { id: "inv4", invoiceNo: "QUO-2026-44", type: "quotation", leadId: "l8", customerName: "Suresh Nair", company: "Nair Builders", city: "Kochi", state: "Kerala", gstin: "", date: "2026-05-19", dueDate: "2026-05-26", status: "Draft", items: [{ productId: "p2", name: "TMT Bars Fe-500", qty: 5000, unit: "kg", price: 58, gstRate: 18 }, { productId: "p5", name: "Iron Angle 50x50mm", qty: 1000, unit: "kg", price: 52, gstRate: 18 }], subtotal: 342000, cgst: 0, sgst: 0, igst: 61560, total: 403560, paidAmount: 0, paidOn: null, notes: "Draft — review before sending. IGST since Kerala." },
  { id: "inv5", invoiceNo: "INV-2026-40", type: "invoice", leadId: "l1", customerName: "Ramesh Gupta", company: "Gupta Enterprises", city: "Mumbai", state: "Maharashtra", gstin: "27AABCG1429B1ZD", date: "2026-05-10", dueDate: "2026-05-17", status: "Paid", items: [{ productId: "p1", name: "MS Steel Pipes 1 inch", qty: 1000, unit: "kg", price: 65, gstRate: 18 }], subtotal: 65000, cgst: 5850, sgst: 5850, igst: 0, total: 76700, paidAmount: 76700, paidOn: "2026-05-12", notes: "Repeat order. Good client." },
]

export const activities = [
  { id: "act1", leadId: "l1", type: "call", description: "Called Ramesh. Discussed monthly supply pricing for MS Pipes. He wants 500kg first trial order.", timestamp: "2026-05-19 11:30 AM", userId: "u2", userName: "Ravi Kumar", duration: "8 min 32 sec" },
  { id: "act2", leadId: "l1", type: "whatsapp", description: "Sent product catalog and pricing on WhatsApp. Also sent company profile PDF.", timestamp: "2026-05-19 11:50 AM", userId: "u2", userName: "Ravi Kumar" },
  { id: "act3", leadId: "l1", type: "note", description: "Ramesh is very interested. Budget is flexible. Wants trial order first then monthly contract.", timestamp: "2026-05-19 12:05 PM", userId: "u2", userName: "Ravi Kumar" },
  { id: "act4", leadId: "l5", type: "call", description: "Spoke with Fatima about export requirements. She needs SS pipes for UAE shipment.", timestamp: "2026-05-19 10:00 AM", userId: "u3", userName: "Priya Shah", duration: "15 min 20 sec" },
  { id: "act5", leadId: "l5", type: "invoice", description: "Sent Invoice INV-2026-42 for ₹4,67,280 via WhatsApp and email. IGST applicable.", timestamp: "2026-05-18 03:00 PM", userId: "u3", userName: "Priya Shah" },
  { id: "act6", leadId: "l8", type: "call", description: "Suresh called! Reference from Ramesh Gupta. Very serious buyer. Needs complete steel package.", timestamp: "2026-05-19 09:30 AM", userId: "u2", userName: "Ravi Kumar", duration: "22 min 10 sec" },
  { id: "act7", leadId: "l8", type: "whatsapp", description: "Sent draft quotation QUO-2026-44 for ₹4,03,560. Awaiting confirmation.", timestamp: "2026-05-19 10:15 AM", userId: "u2", userName: "Ravi Kumar" },
  { id: "act8", leadId: "l4", type: "whatsapp", description: "Arjun messaged on WhatsApp. Interested in TMT bars for building construction.", timestamp: "2026-05-13 04:00 PM", userId: "u2", userName: "Ravi Kumar" },
]

export const followups = [
  { id: "f1", leadId: "l1", leadName: "Ramesh Gupta", company: "Gupta Enterprises", type: "Call", message: "Follow up on trial order confirmation for MS Pipes 500kg. He was very interested.", dueDate: "2026-05-20", dueTime: "11:00 AM", status: "due", priority: "high", assignedTo: "u2", aiTip: "Best time to call: 10-11 AM. Similar profile customers converted after 2nd follow-up." },
  { id: "f2", leadId: "l5", leadName: "Fatima Khan", company: "Khan Exports", type: "WhatsApp", message: "Invoice INV-2026-42 for ₹4,67,280 is overdue. Politely ask for payment status.", dueDate: "2026-05-20", dueTime: "10:00 AM", status: "due", priority: "high", assignedTo: "u3", aiTip: "Invoice overdue by 5 days. Send payment reminder with UPI link." },
  { id: "f3", leadId: "l8", leadName: "Suresh Nair", company: "Nair Builders", type: "Call", message: "Follow up on draft quotation QUO-2026-44 for ₹4,03,560. VIP referral client.", dueDate: "2026-05-20", dueTime: "02:00 PM", status: "due", priority: "high", assignedTo: "u2", aiTip: "VIP referral from Ramesh. Close this today. Offer 2% discount if hesitant." },
  { id: "f4", leadId: "l4", leadName: "Arjun Singh", company: "Singh Constructions", type: "Call", message: "Second follow-up call. He said to call after 2 days from May 18.", dueDate: "2026-05-20", dueTime: "03:30 PM", status: "due", priority: "medium", assignedTo: "u2", aiTip: "Government project timeline — be patient. Send official company profile." },
  { id: "f5", leadId: "l10", leadName: "Ananya Krishnan", company: "Krishna Infrastructure", type: "WhatsApp", message: "Send government project specific brochure and MSME certificate.", dueDate: "2026-05-20", dueTime: "04:00 PM", status: "due", priority: "medium", assignedTo: "u3", aiTip: "Government buyer — needs formal documents. High value if won." },
  { id: "f6", leadId: "l2", leadName: "Sanjay Verma", company: "Verma Trading", type: "Call", message: "Check decision on steel sheets. He was comparing with 2 other vendors.", dueDate: "2026-05-21", dueTime: "11:00 AM", status: "upcoming", priority: "high", assignedTo: "u3", aiTip: "Competing with 2 others. Offer 5% bulk discount to win this deal." },
  { id: "f7", leadId: "l6", leadName: "Rohit Agarwal", company: "Agarwal Pipes", type: "WhatsApp", message: "Send revised quotation with 3% additional discount on GI pipes.", dueDate: "2026-05-21", dueTime: "10:00 AM", status: "upcoming", priority: "medium", assignedTo: "u2", aiTip: "Price sensitive client. 3% discount should close the deal." },
  { id: "f8", leadId: "l12", leadName: "Geeta Pandey", company: "Pandey Construction", type: "Call", message: "Check if site engineer approved the binding wire specs.", dueDate: "2026-05-22", dueTime: "03:00 PM", status: "upcoming", priority: "low", assignedTo: "u2", aiTip: "Small order but could become monthly supply contract." },
]

export const dashboardStats = {
  totalLeadsToday: 3,
  revenueThisMonth: 947180,
  followupsDue: 5,
  dealsWonThisWeek: 1,
  totalLeads: 12,
  hotLeads: 3,
  overdueInvoices: 1,
  teamCheckedIn: 3,
}

export const pipelineData = [
  { stage: "NEW", count: 2, value: 110000, color: "#516F90" },
  { stage: "CALLED", count: 3, value: 1052000, color: "#06038D" },
  { stage: "WARM", count: 4, value: 293000, color: "#F5BE5E" },
  { stage: "HOT", count: 3, value: 955000, color: "#FF9933" },
  { stage: "WON", count: 1, value: 165000, color: "#00B69B" },
  { stage: "LOST", count: 1, value: 78000, color: "#F04E55" },
]

export const revenueByMonth = [
  { month: "Jan", revenue: 285000 },
  { month: "Feb", revenue: 340000 },
  { month: "Mar", revenue: 520000 },
  { month: "Apr", revenue: 410000 },
  { month: "May", revenue: 947180 },
]

export const leadsBySource = [
  { source: "IndiaMart", count: 4, color: "#FF9933" },
  { source: "JustDial", count: 3, color: "#06038D" },
  { source: "WhatsApp", count: 2, color: "#25D366" },
  { source: "Facebook Ad", count: 2, color: "#1877F2" },
  { source: "Reference", count: 1, color: "#06038D" },
  { source: "Google Ad", count: 1, color: "#F5BE5E" },
]

export const lossReasons = [
  "Went to competitor",
  "Price too high",
  "Not interested",
  "No budget",
  "No response after 7 days",
  "Requirement changed",
]

export const leadSources = [
  "IndiaMart Lead",
  "JustDial Lead",
  "TradeIndia Lead",
  "WhatsApp Direct",
  "Facebook Ad",
  "Instagram Ad",
  "Google Ad",
  "Website Form",
  "Walk-in",
  "Phone Call",
  "Reference",
  "Exhibition or Event",
  "Other",
]

export const industries = [
  "Manufacturing",
  "Trading / Wholesale",
  "Retail",
  "Construction",
  "Healthcare",
  "Education",
  "Food & Restaurant",
  "IT / Technology",
  "Automobile",
  "Fashion & Textile",
  "Real Estate",
  "Agriculture",
  "Logistics",
  "Finance / Banking",
  "Other",
]

export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh",
]
