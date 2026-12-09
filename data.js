"use strict";
// Shared sample data. R = last digit of roll no 253 = 3. Student: Rumaisa Yasin.
const CONFIG = {
  R: 3,
  agency: "Karakoram Trails",
  maxSeatsPerPlan: 12 // additional business rule (group-size cap)
};
CONFIG.discountPercent = 5 + CONFIG.R;           // 5 + R
CONFIG.serviceCharge = 100 + 20 * CONFIG.R;      // PKR 100 + 20R
CONFIG.qtyBonus = 2 + CONFIG.R;                  // 2 + R

const catalogue = [
  { id: "N01", name: "Hunza Valley Escape", category: "Northern Areas", price: 45000, capacity: 8, description: "5 days of Karimabad, Attabad Lake and the Khunjerab road." },
  { id: "N02", name: "Skardu & Shangrila", category: "Northern Areas", price: 52000, capacity: 6, description: "Shigar Fort, Shangrila Resort and the cold desert at Katpana." },
  { id: "N03", name: "Naran & Kaghan Lakes", category: "Northern Areas", price: 28000, capacity: 12, description: "Saif-ul-Malook, Lalazar and Babusar Top in 3 days." },
  { id: "C01", name: "Lahore Heritage Walk", category: "Culture", price: 6500, capacity: 20, description: "Walled City, Badshahi Mosque and a street-food finish." },
  { id: "C02", name: "Mohenjo-daro Expedition", category: "Culture", price: 38000, capacity: 3, description: "Indus Valley ruins with an archaeologist guide." },
  { id: "C03", name: "Taxila & Islamabad Tour", category: "Culture", price: 15000, capacity: 10, description: "Gandhara museum, Faisal Mosque and Margalla viewpoints." },
  { id: "A01", name: "Fairy Meadows Trek", category: "Adventure", price: 34000, capacity: 4, description: "Hike to Nanga Parbat base viewpoint, tents included." },
  { id: "A02", name: "Deosai Plains Camping", category: "Adventure", price: 22000, capacity: 10, description: "Two nights under the stars on the Land of Giants." },
  { id: "A03", name: "Kunhar River Rafting", category: "Adventure", price: 12000, capacity: 15, description: "Grade III rapids with certified safety guides." }
];
