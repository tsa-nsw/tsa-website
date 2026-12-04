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
 * COMMITTEE (Committee page)
 * thai: name in Thai script. name: name in English. role: position.
 * The first executive is shown with a filled (dark) role badge.
 */
const COMMITTEE_YEAR = "2027";

// Placeholders ("To be announced") are positions not yet confirmed.
const EXECUTIVES = [
  { thai: "นรภัทร กิตติวิเศษ",          name: "Norapat Kittivises",        role: "President of TSA NSW" },
  { thai: "ณภัทร ยงศิริชัยสกุล",         name: "Napat Yongsirichaisakul",   role: "Vice-President (Student Experience)" },
  { thai: "จิรวรรณ ศิริขันธ์ เพเดอร์เซน",  name: "Jirawan Sirikhan Pedersen", role: "Vice-President (Internal Operations)" },
  { thai: "ภัทรานิษฐ์ โกวิทจินดาชัย",       name: "Pattranit Kovitchindachai", role: "Vice-President (Academic & Career)" },
];

const WORKING_GROUP = [
  { thai: "เหมิศา ปิ่นเวหาส์",            name: "Hemisa Pinweha",            role: "General Secretary" },
  { thai: "นันท์ณภัส ชลเกตุ",             name: "Nannaphat Jalaketu",        role: "External Relations Director" },
  { thai: "รอประกาศ",                   name: "To be announced",          role: "Financial Director" },
  { thai: "รอประกาศ",                   name: "To be announced",          role: "Legal Director" },
  { thai: "รอประกาศ",                   name: "To be announced",          role: "Event Director" },
  { thai: "กรพินธุ์ จารุกุลวนิช",          name: "Korapin Jarukulwanich",     role: "Academic Director" },
  { thai: "สราญ วงศาริยวานิช",           name: "Saran Wongsariyawanich",    role: "Marketing Director" },
  { thai: "รอประกาศ",                   name: "To be announced",          role: "Communication Director" },
];

const UNI_REPS = [
  { code: "MQ",   thai: "ธนโชติ อิ่มแสง", name: "Tanachote Imseang", role: "President, Macquarie University Thai Society (MQ Thai)" },
  { code: "UNSW", thai: "อรากร จิวะสันติการ", name: "Arakorn Jivasantikarn", role: "President, Thai Students Society of UNSW (TSS UNSW)" },
  { code: "USYD", thai: "รอประกาศ", name: "To be announced", role: "President, Sydney University Thai Society (SU Thai)" },
  { code: "UTS",  thai: "พิชาภพ มัลลานู", name: "Pichapob Mallanoo", role: "President, UTS Thai Society (UTS Thai)" },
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
  nonMemberPartnersLabel: "Non-member partners 2026",
  nonMemberPartners: ["University of Queensland", "Australian National University"],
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
