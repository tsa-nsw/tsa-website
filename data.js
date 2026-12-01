/*
 * SITE CONTENT
 * Edit this file to update the website. Routine updates (events, committee,
 * societies, sponsors, links) should never require touching the other files.
 *
 * Text here is shown exactly as written. Keep Thai names in Thai script.
 */

/* ---------- General links ---------- */
const SITE = {
  email: "contact@thaistudentsnsw.au",
  facebook: "https://www.facebook.com/ThaiStudentsAssociationNSW/",
  instagram: "https://www.instagram.com/tsa_nsw/",
  linkedin: "https://www.linkedin.com/company/thai-student-nsw/",
  // Link for the "Read now" button on the Committee page.
  constitution: "https://drive.google.com/file/d/1QKvu1kM-tpEmrCHPkaCCtQ1BeH5Y17HE/view?usp=sharing",
};

/*
 * ELECTION BANNER (top of the Committee page)
 * Set show: false to hide it once voting closes.
 */
const ELECTION = {
  show: false,
  title: "2027 Executive Committee Election",
  tagline: "The future of TSA NSW is in your hands!",
  voteUrl: "https://forms.gle/cgTzBy4YGUPxhZFy8",
  announcementsUrl: "https://drive.google.com/drive/folders/1sWD2fyhphxAfOwoljHhIgRd8UDtpO8df?usp=sharing",
};

/*
 * EVENTS (homepage, "Our Events")
 * date: YYYY-MM-DD. Past events are hidden automatically, and the whole
 * "Our Events" section is hidden when there are no upcoming events.
 * Example entry:
 * {
 *   title: "AGM'27",
 *   date: "2027-11-27",
 *   time: "18:00 – 19:15",
 *   location: "LOCATION TBA",
 *   link: "",            // optional RSVP or ticket URL
 * },
 */
const EVENTS = [];

/*
 * THAI FOODIE MAP (Membership page)
 * Partner restaurants for the Thai Foodie Pass, shown as pins on a map.
 * The map stays hidden until at least one restaurant is listed.
 *
 * To get coords: open Google Maps, right-click the restaurant, then click the
 * numbers at the top of the menu (e.g. -33.8798, 151.2041) to copy them, and
 * paste them between the quotes.
 * Example entry:
 * {
 *   name: "Example Thai Kitchen",
 *   coords: "-33.8798, 151.2041",
 *   address: "123 George St, Haymarket",   // optional
 *   deal: "10% off food and drinks",        // optional
 * },
 */
const RESTAURANTS = [
  {
    name: "Chapayom",
    coords: "-33.8759, 151.2059",
    address: "551 George St, Sydney NSW 2000",
  },
];

/*
 * COMMITTEE (Committee page)
 * thai: name in Thai script. name: name in English. role: position.
 * The first executive is shown with a filled (dark) role badge.
 */
const COMMITTEE_YEAR = "2026";

const EXECUTIVES = [
  { thai: "กฤษณ์ พรหมโรกุล",        name: "Krit Promrokul",           role: "President of TSA NSW" },
  { thai: "ศุภิสรา งามประเสริฐพงศ์",   name: "Supisara Ngamprasertpong", role: "Vice-President (Finance & Operations)" },
  { thai: "ฉัฐวีณ์ นันทวิมลชัย",        name: "Chatawee Nanvimolchai",    role: "Vice-President (Student Experience)" },
  { thai: "ณหทัย อนุภาพพันธ์",        name: "Nahatai Anupapphan",       role: "Vice-President (Academic & Career)" },
];

const WORKING_GROUP = [
  { thai: "อภิชญา ทองดีเลิศ",         name: "Apichaya Thongdeelert",    role: "General Secretary" },
  { thai: "เฌอฟ้า เลิศลาภวสิน",       name: "Cherfah Lertlarpwasin",    role: "External Relations Director" },
  { thai: "ณภัทร สยุมภูรจินันท์",       name: "Napat Sayumpoorujinant",   role: "Financial Director" },
  { thai: "ปีย์ จารุศร",               name: "Piya Charusorn",           role: "Legal Director" },
  { thai: "ชัญญา ลิ้มสถิรานันท์",       name: "Chanya Limsathiranan",     role: "Event Director" },
  { thai: "อภิสรา สีเพชรเหลือง",       name: "Apisara Siphetlueang",     role: "Academic Director" },
  { thai: "ภัทรนันท์ อนุชาติชัยกุล",     name: "Pataranunt Anuchartchaikul", role: "Marketing Director" },
  { thai: "สายดนตรี บุญรัชต์",         name: "Saidontree Boonyarud",     role: "Communication Director" },
];

const UNI_REPS = [
  { code: "MQ",   thai: "ณภัทร วรวงศ์",         name: "Napat Woarawong",      role: "President, Macquarie University Thai Society (MQ Thai)" },
  { code: "UNSW", thai: "ปีย์ จารุศร",           name: "Piya Charusorn",       role: "President, Thai Students Society of UNSW (TSS UNSW)" },
  { code: "USYD", thai: "ชัญญา ลิ้มสถิรานันท์",   name: "Chanya Limsathiranan", role: "President, Sydney University Thai Society (SU Thai)" },
  { code: "UTS",  thai: "นรภัทร กิตติวิเศษ",      name: "Norapat Kittivises",   role: "President, UTS Thai Society (UTS Thai)" },
];

/*
 * MEMBER SOCIETIES
 * Used on the About, Membership and Contact pages.
 * label: short name on the About page. code: label on the Membership page.
 * applyUrl: where "Contact to apply" on the Membership page goes (the
 * society's student union club page). Leave "" to use the email instead.
 */
const SOCIETIES = [
  { label: "MQ",   code: "MQ",   university: "Macquarie University",            society: "MQ Thai Society",  email: "mqthaisociety@gmail.com", crest: "images/crest-mq.png",
    applyUrl: "" },
  { label: "UNSW", code: "UNSW", university: "University of New South Wales",   society: "TSS UNSW",         email: "tss.unsw@gmail.com",      crest: "images/crest-unsw.png",
    applyUrl: "https://campus.hellorubric.com/?s=8886" },
  { label: "UTS",  code: "UTS",  university: "University of Technology Sydney", society: "UTS Thai Society", email: "thai@activateuts.com.au", crest: "images/crest-uts.png",
    applyUrl: "https://www.activateuts.com.au/clubs/thai-society/" },
  { label: "USyd", code: "USYD", university: "University of Sydney",            society: "SU Thai",          email: "suthai.usyd@gmail.com",   crest: "images/crest-usyd.png",
    applyUrl: "https://usu.edu.au/clubs/suthai" },
];

// Order of the email grid on the Contact page (by label).
const CONTACT_ORDER = ["MQ", "UNSW", "USyd", "UTS"];

/* ---------- About page facts ---------- */
const ORG = {
  umbrellaMeta: "Umbrella body · 350+ active members · S1/2026",
  nonMemberPartnersLabel: "Non-member partners 2025",
  nonMemberPartners: ["University of Melbourne", "University of Queensland"],
  registeredName: "Thai Students Association of New South Wales Inc.",
  incorporationNumber: "INC 2600396",
  abn: "75 843 675 426",
};

/*
 * FOOTER: principal sponsors and endorsement (every page)
 * logo: image in images/. url: optional website link.
 */
const SPONSORS = [
  { name: "Lion Brand",    logo: "images/sponsor-lion-brand.png",    url: "" },
  { name: "Chef's Choice", logo: "images/sponsor-chefs-choice.png", url: "" },
];

const ENDORSEMENT = {
  name: "the Royal Thai Consulate-General, Sydney",
  logo: "images/consulate-seal.png",
};

/*
 * SPONSORSHIP TIERS (Partnership & Sponsorship page)
 * style: "gold", "silver" or "bronze" sets the card colours.
 * inKind is optional.
 */
const EVENT_TIERS = [
  { tier: "Gold",   style: "gold",   amount: "$1,000", inKind: "In-kind: $1,500+",
    perks: ["Title sponsorship", "Event branding placement", "Digital media exposure", "On-site acknowledgement & recognition"] },
  { tier: "Silver", style: "silver", amount: "$500",   inKind: "In-kind: $750–$1,499",
    perks: ["Event branding placement", "Digital media exposure", "On-site acknowledgement & recognition"] },
  { tier: "Bronze", style: "bronze", amount: "$200",   inKind: "In-kind: $300–$749",
    perks: ["Digital media exposure", "On-site acknowledgement & recognition"] },
];

const ANNUAL_TIERS = [
  { tier: "Principal", style: "gold",   amount: "$3,000+",
    perks: ["Title sponsor in 3 major events incl. branding", "Comprehensive annual brand presence", "Annual digital media exposure", "Premium visibility & recognition"] },
  { tier: "Silver",    style: "silver", amount: "$1,500–$2,999",
    perks: ["Title sponsor in 1 major event incl. branding", "Comprehensive annual brand presence", "Annual digital media exposure", "Premium visibility & recognition"] },
  { tier: "Bronze",    style: "bronze", amount: "$800–$1,499",
    perks: ["Annual digital media exposure", "On-site acknowledgement & recognition"] },
];
