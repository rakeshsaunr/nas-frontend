import { useState, useEffect, useCallback } from "react";
import { useLocation, Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, ArrowLeft, ZoomIn } from "lucide-react";

const galleryData = {
  "/service/installation-services/industrial/camera": {
    title: "CCTV Camera Installation",
    subtitle: "Installation PICS → CCTV",
    description: "Real project photos from our professional CCTV camera installation work across homes, offices, factories, and commercial premises.",
    accent: "from-gray-900 via-red-900 to-red-700",
    tag: "Installation",
    images: [
      { src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900&auto=format&fit=crop", caption: "Outdoor Dome Camera — Commercial Rooftop" },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop", caption: "IP Bullet Camera — Factory Gate" },
      { src: "https://images.unsplash.com/photo-1574807664053-e7ba9ffa1023?w=900&auto=format&fit=crop", caption: "PTZ Camera — Large Campus" },
      { src: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=900&auto=format&fit=crop", caption: "Corridor Camera — Office Building" },
      { src: "https://images.unsplash.com/photo-1580983554833-24ece8e8a6e0?w=900&auto=format&fit=crop", caption: "Indoor Dome — Retail Store" },
      { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop", caption: "Camera Array — Warehouse Project" },
      { src: "https://images.unsplash.com/photo-1590935217281-8f102120d683?w=900&auto=format&fit=crop", caption: "Night-Vision Camera — Parking Area" },
      { src: "https://images.unsplash.com/photo-1512757776214-26d36777b513?w=900&auto=format&fit=crop", caption: "Speed Dome Camera — Industrial Zone" },
    ],
    parentLink: "/service/installation-services",
    parentLabel: "Installation Services",
  },
  "/service/installation-services/industrial/dvr": {
    title: "DVR / NVR Installation",
    subtitle: "Installation PICS → CCTV",
    description: "Professional DVR and NVR recorder installation work — from server rooms to control rooms and data cabinets.",
    accent: "from-slate-900 via-slate-700 to-red-700",
    tag: "Installation",
    images: [
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&auto=format&fit=crop", caption: "16-Channel NVR — Data Cabinet Setup" },
      { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop", caption: "DVR Rack Mount — Server Room" },
      { src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&auto=format&fit=crop", caption: "Network Cabinet — Office Data Centre" },
      { src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&auto=format&fit=crop", caption: "Monitoring Station — Control Room" },
      { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop", caption: "Live View Dashboard — NVR Config" },
      { src: "https://images.unsplash.com/photo-1591267990532-e5bdb1b0cae8?w=900&auto=format&fit=crop", caption: "32-Ch DVR — Industrial Site" },
    ],
    parentLink: "/service/installation-services",
    parentLabel: "Installation Services",
  },
  "/service/installation-services/residential/intercom": {
    title: "Intercom System Installation",
    subtitle: "Installation PICS → EPABX",
    description: "Intercom panel and internal communication system installations for apartments, offices, hospitals and gated communities.",
    accent: "from-blue-900 via-blue-800 to-red-700",
    tag: "Installation",
    images: [
      { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop", caption: "Office Intercom Panel — Corporate HQ" },
      { src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop", caption: "Video Intercom — Residential Gate" },
      { src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop", caption: "IP Intercom — Multi-Storey Building" },
      { src: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d3?w=900&auto=format&fit=crop", caption: "Door Station — Hospital Block" },
      { src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&auto=format&fit=crop", caption: "Colony Intercom — Gated Society" },
      { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&auto=format&fit=crop", caption: "Commercial Intercom — Shopping Mall" },
    ],
    parentLink: "/service/installation-services",
    parentLabel: "Installation Services",
  },
  "/service/installation-services/residential/console": {
    title: "EPABX Console Setup",
    subtitle: "Installation PICS → EPABX",
    description: "EPABX operator console and telephone exchange installations for corporate offices, hotels, hospitals and call centres.",
    accent: "from-purple-900 via-red-800 to-red-600",
    tag: "Installation",
    images: [
      { src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop", caption: "EPABX Console — Corporate Office" },
      { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&auto=format&fit=crop", caption: "Operator Station — Hotel Reception" },
      { src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop", caption: "IP-PBX Rack — IT Company" },
      { src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&auto=format&fit=crop", caption: "Switchboard Room — Hospital Campus" },
      { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop", caption: "Multi-Line EPABX — Call Centre" },
      { src: "https://images.unsplash.com/photo-1590935217281-8f102120d683?w=900&auto=format&fit=crop", caption: "PBX Extension Setup — Showroom" },
    ],
    parentLink: "/service/installation-services",
    parentLabel: "Installation Services",
  },
  "/service/installation-services/networking": {
    title: "Networking Installation",
    subtitle: "Installation PICS → Networking",
    description: "Structured cabling, LAN/WAN setup, fiber optic, and network cabinet installations across commercial and industrial sites.",
    accent: "from-green-900 via-green-800 to-red-700",
    tag: "Installation",
    images: [
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&auto=format&fit=crop", caption: "Structured Cabling — Office LAN" },
      { src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&auto=format&fit=crop", caption: "Network Rack — Data Centre" },
      { src: "https://images.unsplash.com/photo-1580983554833-24ece8e8a6e0?w=900&auto=format&fit=crop", caption: "Patch Panel — Server Room" },
      { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop", caption: "Switch Stack — IT Infrastructure" },
      { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&auto=format&fit=crop", caption: "Fiber Optic — Campus Network" },
      { src: "https://images.unsplash.com/photo-1591267990532-e5bdb1b0cae8?w=900&auto=format&fit=crop", caption: "WiFi Access Points — Factory Floor" },
      { src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop", caption: "Underground Cable Routing — Industrial" },
      { src: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=900&auto=format&fit=crop", caption: "Cable Tray — Commercial Building" },
    ],
    parentLink: "/service/installation-services",
    parentLabel: "Installation Services",
  },
  "/service/installation-services/multiple-product": {
    title: "Multiple Product Installation",
    subtitle: "Installation PICS → Multiple Product",
    description: "Complete multi-system project installations combining CCTV, networking, access control, intercom and automation in one go.",
    accent: "from-orange-900 via-red-800 to-red-600",
    tag: "Installation",
    images: [
      { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop", caption: "Full System Installation — Office Complex" },
      { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&auto=format&fit=crop", caption: "Integrated Setup — Commercial Tower" },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop", caption: "CCTV + Access Control — Factory" },
      { src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&auto=format&fit=crop", caption: "Networking + Security — Hospital" },
      { src: "https://images.unsplash.com/photo-1580983554833-24ece8e8a6e0?w=900&auto=format&fit=crop", caption: "Smart Campus — University Project" },
      { src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900&auto=format&fit=crop", caption: "Turnkey Installation — Mall Project" },
    ],
    parentLink: "/service/installation-services",
    parentLabel: "Installation Services",
  },
  "/service/maintenance-services/annual/option1": {
    title: "Annual Maintenance — Batch 1",
    subtitle: "Maintenance PICS → Annual",
    description: "Annual preventive maintenance visits, inspection reports, and scheduled servicing of installed systems — Batch 1.",
    accent: "from-cyan-900 via-blue-800 to-red-700",
    tag: "Maintenance",
    images: [
      { src: "https://images.unsplash.com/photo-1581092160607-ee22731c2e03?w=900&auto=format&fit=crop", caption: "Camera Lens Cleaning — Annual Round" },
      { src: "https://images.unsplash.com/photo-1581092795442-6cfd28c23af0?w=900&auto=format&fit=crop", caption: "DVR Health Check — Service Visit" },
      { src: "https://images.unsplash.com/photo-1581092334651-ddf19d754b15?w=900&auto=format&fit=crop", caption: "Network Switch Inspection" },
      { src: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=900&auto=format&fit=crop", caption: "Cable Tray Maintenance" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop", caption: "On-Site Engineer — Client Office" },
      { src: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=900&auto=format&fit=crop", caption: "System Testing — AMC Visit" },
    ],
    parentLink: "/service/maintenance-services",
    parentLabel: "Maintenance Services",
  },
  "/service/maintenance-services/annual/option2": {
    title: "Annual Maintenance — Batch 2",
    subtitle: "Maintenance PICS → Annual",
    description: "Second batch of annual maintenance visits showing comprehensive system checks and performance tune-ups.",
    accent: "from-teal-900 via-teal-700 to-red-700",
    tag: "Maintenance",
    images: [
      { src: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=900&auto=format&fit=crop", caption: "System Audit — Corporate Client" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop", caption: "Field Engineer — Maintenance Round" },
      { src: "https://images.unsplash.com/photo-1581092160607-ee22731c2e03?w=900&auto=format&fit=crop", caption: "Recording Check — NVR" },
      { src: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=900&auto=format&fit=crop", caption: "Access Control Servicing" },
      { src: "https://images.unsplash.com/photo-1581092334651-ddf19d754b15?w=900&auto=format&fit=crop", caption: "Firmware Update — Annual Service" },
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&auto=format&fit=crop", caption: "Patch Panel Inspection" },
    ],
    parentLink: "/service/maintenance-services",
    parentLabel: "Maintenance Services",
  },
  "/service/maintenance-services/quarterly/option1": {
    title: "Quarterly Maintenance — Batch 1",
    subtitle: "Maintenance PICS → Quarterly",
    description: "Quarterly inspection visits ensuring CCTV, networking and security systems run at peak performance — Batch 1.",
    accent: "from-indigo-900 via-indigo-700 to-red-700",
    tag: "Maintenance",
    images: [
      { src: "https://images.unsplash.com/photo-1581092160607-ee22731c2e03?w=900&auto=format&fit=crop", caption: "Q1 Inspection — Camera Check" },
      { src: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=900&auto=format&fit=crop", caption: "Quarterly Audit — Network Systems" },
      { src: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=900&auto=format&fit=crop", caption: "Intercom Servicing — Q1" },
      { src: "https://images.unsplash.com/photo-1581092795442-6cfd28c23af0?w=900&auto=format&fit=crop", caption: "Storage Health Check — DVR" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop", caption: "Site Visit — Industrial Client" },
      { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&auto=format&fit=crop", caption: "Fiber Connector Cleaning" },
    ],
    parentLink: "/service/maintenance-services",
    parentLabel: "Maintenance Services",
  },
  "/service/maintenance-services/quarterly/option2": {
    title: "Quarterly Maintenance — Batch 2",
    subtitle: "Maintenance PICS → Quarterly",
    description: "Second batch of quarterly service visits with preventive checks and performance reports for our AMC clients.",
    accent: "from-violet-900 via-violet-700 to-red-700",
    tag: "Maintenance",
    images: [
      { src: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=900&auto=format&fit=crop", caption: "Q2 Service — Corporate Building" },
      { src: "https://images.unsplash.com/photo-1581092334651-ddf19d754b15?w=900&auto=format&fit=crop", caption: "System Test — Quarterly Round" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop", caption: "Engineer Visit — Hospital AMC" },
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&auto=format&fit=crop", caption: "Switch Maintenance — Q2" },
      { src: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=900&auto=format&fit=crop", caption: "Biometric Cleaning — Quarterly" },
      { src: "https://images.unsplash.com/photo-1581092795442-6cfd28c23af0?w=900&auto=format&fit=crop", caption: "NVR Backup Check — Office" },
    ],
    parentLink: "/service/maintenance-services",
    parentLabel: "Maintenance Services",
  },
  "/service/maintenance-services/emergency": {
    title: "Emergency Service Calls",
    subtitle: "Maintenance PICS → Emergency",
    description: "Our rapid-response emergency maintenance team in action — fixing breakdowns and restoring critical systems 24×7.",
    accent: "from-red-900 via-red-700 to-orange-600",
    tag: "Emergency",
    images: [
      { src: "https://images.unsplash.com/photo-1581092334651-ddf19d754b15?w=900&auto=format&fit=crop", caption: "Emergency DVR Repair — Night Call" },
      { src: "https://images.unsplash.com/photo-1581092160607-ee22731c2e03?w=900&auto=format&fit=crop", caption: "Camera Down — Rapid Response" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&auto=format&fit=crop", caption: "On-Call Engineer — Weekend" },
      { src: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=900&auto=format&fit=crop", caption: "Network Failure — Emergency Fix" },
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&auto=format&fit=crop", caption: "Switch Replacement — Urgent" },
      { src: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=900&auto=format&fit=crop", caption: "Fire Alarm Fault — Emergency Response" },
    ],
    parentLink: "/service/maintenance-services",
    parentLabel: "Maintenance Services",
  },
  "/service/amc-services/festival/holi": {
    title: "Holi Celebrations",
    subtitle: "Celebrations → Festival",
    description: "Our team's vibrant Holi celebrations — colours, joy and togetherness that define the NAS family spirit.",
    accent: "from-pink-600 via-purple-600 to-orange-500",
    tag: "Festival",
    images: [
      { src: "https://images.unsplash.com/photo-1576466759968-e2e50fcfc5ad?w=900&auto=format&fit=crop", caption: "Holi Celebration — NAS Team 2024" },
      { src: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=900&auto=format&fit=crop", caption: "Colors of Joy — Office Holi" },
      { src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&auto=format&fit=crop", caption: "Happy Holi — Team Fun" },
      { src: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=900&auto=format&fit=crop", caption: "Color Play — Staff Celebration" },
      { src: "https://images.unsplash.com/photo-1608501078713-8e445a709b39?w=900&auto=format&fit=crop", caption: "Festival Gathering — NAS Family" },
      { src: "https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?w=900&auto=format&fit=crop", caption: "Holi Colours — Annual Bash" },
    ],
    parentLink: "/service/amc-services",
    parentLabel: "AMC Services",
  },
  "/service/amc-services/festival/diwali": {
    title: "Diwali Celebrations",
    subtitle: "Celebrations → Festival",
    description: "Diwali — the festival of lights celebrated with warmth, sweets, diyas and gifts across our entire NAS team.",
    accent: "from-yellow-600 via-orange-600 to-red-600",
    tag: "Festival",
    images: [
      { src: "https://images.unsplash.com/photo-1609169565941-9e02da50b9dd?w=900&auto=format&fit=crop", caption: "Diwali Lighting — Office Decor" },
      { src: "https://images.unsplash.com/photo-1576991557669-19f3fffeb7be?w=900&auto=format&fit=crop", caption: "Diyas & Rangoli — NAS Celebration" },
      { src: "https://images.unsplash.com/photo-1609258543938-7c8d2daf8b0d?w=900&auto=format&fit=crop", caption: "Festival of Lights — Team Gathering" },
      { src: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=900&auto=format&fit=crop", caption: "Diwali Gifts — Staff Distribution" },
      { src: "https://images.unsplash.com/photo-1575476942049-e91d6e4c4a82?w=900&auto=format&fit=crop", caption: "Illuminated Office — Diwali Night" },
      { src: "https://images.unsplash.com/photo-1608284545717-f2d08ab4faf7?w=900&auto=format&fit=crop", caption: "Sweets & Celebration — NAS Family" },
    ],
    parentLink: "/service/amc-services",
    parentLabel: "AMC Services",
  },
  "/service/amc-services/team-party": {
    title: "Team Party",
    subtitle: "Celebrations → Team Party",
    description: "Our team outings, birthday bashes, farewell parties and year-end celebrations that make the NAS family stronger.",
    accent: "from-blue-700 via-purple-700 to-red-600",
    tag: "Celebration",
    images: [
      { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900&auto=format&fit=crop", caption: "Year-End Party — NAS Team 2024" },
      { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&auto=format&fit=crop", caption: "Team Outing — Picnic Day" },
      { src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&auto=format&fit=crop", caption: "Office Birthday Celebration" },
      { src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900&auto=format&fit=crop", caption: "Team Lunch — Monthly Gathering" },
      { src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=900&auto=format&fit=crop", caption: "Group Photo — Annual Meet" },
      { src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&auto=format&fit=crop", caption: "Farewell Party — Team Member" },
      { src: "https://images.unsplash.com/photo-1543269664-76bc3997d9ea?w=900&auto=format&fit=crop", caption: "Team Fun — Indoor Games Day" },
      { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop", caption: "Team Dinner — Project Success" },
    ],
    parentLink: "/service/amc-services",
    parentLabel: "AMC Services",
  },
  "/service/amc-services/rewards/star-employee": {
    title: "Star Employee Awards",
    subtitle: "Awards & Rewards → Star Employee",
    description: "Recognising our outstanding performers — monthly and quarterly Star Employee awards celebrating excellence and dedication.",
    accent: "from-amber-700 via-yellow-600 to-red-600",
    tag: "Awards",
    images: [
      { src: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=900&auto=format&fit=crop", caption: "Star Employee of the Month — Q1" },
      { src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&auto=format&fit=crop", caption: "Award Ceremony — Annual Event" },
      { src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=900&auto=format&fit=crop", caption: "Certificate Presentation — Sales Star" },
      { src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&auto=format&fit=crop", caption: "Recognition Moment — Service Team" },
      { src: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=900&auto=format&fit=crop", caption: "Trophy Handover — Director's Award" },
      { src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&auto=format&fit=crop", caption: "Star Performer — Annual Gala" },
    ],
    parentLink: "/service/amc-services",
    parentLabel: "AMC Services",
  },
  "/service/amc-services/rewards/best-team": {
    title: "Best Team Awards",
    subtitle: "Awards & Rewards → Best Team",
    description: "Celebrating our best-performing teams — recognising collective effort, collaboration and results that drive NAS forward.",
    accent: "from-emerald-800 via-green-700 to-red-600",
    tag: "Awards",
    images: [
      { src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&auto=format&fit=crop", caption: "Best Team Trophy — Installation Squad" },
      { src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=900&auto=format&fit=crop", caption: "Team Award — Service Department" },
      { src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&auto=format&fit=crop", caption: "Group Recognition — Annual Night" },
      { src: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=900&auto=format&fit=crop", caption: "Best Department Award — 2024" },
      { src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=900&auto=format&fit=crop", caption: "Winning Team — Sales Challenge" },
      { src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900&auto=format&fit=crop", caption: "Team Celebration — Post Award" },
    ],
    parentLink: "/service/amc-services",
    parentLabel: "AMC Services",
  },
};

const defaultData = {
  title: "Project Gallery",
  subtitle: "Project & People",
  description: "A visual showcase of our project work, team moments and milestones.",
  accent: "from-gray-900 via-red-900 to-red-700",
  tag: "Gallery",
  images: [],
  parentLink: "/",
  parentLabel: "Home",
};

export default function PhotoGallery() {
  const { pathname } = useLocation();
  const data = galleryData[pathname] || defaultData;
  const { title, subtitle, description, accent, tag, images, parentLink, parentLabel } = data;

  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);

  const prev = useCallback(() => {
    setLightbox((i) => (i > 0 ? i - 1 : images.length - 1));
  }, [images.length]);

  const next = useCallback(() => {
    setLightbox((i) => (i < images.length - 1 ? i + 1 : 0));
  }, [images.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (lightbox === null) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, prev, next]);

  useEffect(() => {
    if (lightbox !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${accent} text-white py-16 px-6 overflow-hidden`}>
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-8 right-16 w-80 h-80 rounded-full bg-white blur-3xl" />
          <div className="absolute -bottom-10 left-10 w-64 h-64 rounded-full bg-white blur-2xl" />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <Link
            to={parentLink}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-xs mb-6 transition"
          >
            <ArrowLeft size={14} />
            Back to {parentLabel}
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs tracking-widest uppercase text-white/60">{subtitle}</span>
            <span className="text-xs px-2.5 py-1 bg-white/20 rounded-full font-medium border border-white/20">
              {tag}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{title}</h1>
          <p className="text-white/80 text-base max-w-2xl leading-relaxed">{description}</p>
          <div className="mt-6 inline-flex items-center gap-2 text-white/50 text-xs">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
            </svg>
            {images.length} photos
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        {images.length === 0 ? (
          <div className="text-center py-24 text-gray-400 text-sm">No photos available yet.</div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-0">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="break-inside-avoid mb-4 group relative overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  style={{ display: "block" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-white text-sm font-medium leading-snug">{img.caption}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-white/70 text-xs">
                    <ZoomIn size={12} />
                    Click to enlarge
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition z-10"
            onClick={closeLightbox}
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-xs font-medium z-10">
            {lightbox + 1} / {images.length}
          </div>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition z-10"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] px-20 flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightbox].src}
              alt={images[lightbox].caption}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <p className="text-white/80 text-sm text-center">{images[lightbox].caption}</p>
          </div>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition z-10"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={24} />
          </button>

          {/* Thumbnail strip */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto pb-1 z-10">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setLightbox(idx); }}
                className={`flex-shrink-0 w-12 h-9 rounded-lg overflow-hidden border-2 transition ${
                  idx === lightbox ? "border-white opacity-100" : "border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <img src={img.src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
