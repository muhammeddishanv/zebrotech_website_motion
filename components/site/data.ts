export type Project = {
    slug: string
    title: string
    industry: string
    image: string
    summary: string
    challenge: string
    solution: string
    platform: string
    tags: string[]
}

export const projects: Project[] = [
    {
        slug: "restaurant-management",
        title: "Restaurant Management",
        industry: "Food",
        image: "/restaurant_management.png",
        summary: "A POS-integrated platform that runs orders, tables, kitchen tickets and billing for busy restaurants from one screen.",
        challenge: "Orders, tables and billing were spread across paper slips and disconnected tools.",
        solution: "One tablet-first POS that syncs tables, kitchen display and billing in real time.",
        platform: "Web App + Tablet POS",
        tags: ["POS", "Table Management", "KDS"],
    },
    {
        slug: "turf-booking",
        title: "Turf Booking",
        industry: "Sports",
        image: "/turf_booking.png",
        summary: "A mobile-first booking system that lets players reserve turf slots instantly and gives owners a live view of availability.",
        challenge: "Slot bookings over phone calls led to clashes, no-shows and lost revenue.",
        solution: "Real-time slot booking with online payments and an owner dashboard.",
        platform: "Mobile App + Admin Panel",
        tags: ["Online Booking", "Payments"],
    },
    {
        slug: "dental-clinic",
        title: "Dental Clinic Suite",
        industry: "Health",
        image: "/dental_clinic.png",
        summary: "Clinic software for appointments, charting and patient history, so doctors spend less time on paperwork and more on care.",
        challenge: "Manual appointment books and scattered patient records.",
        solution: "Online scheduling with unified, searchable patient records and treatment charts.",
        platform: "Web Application",
        tags: ["Scheduling", "Patient Records"],
    },
    {
        slug: "dental-lab",
        title: "Dental Lab Software",
        industry: "Health",
        image: "/dental_lab.png",
        summary: "Case tracking and work-order management for dental labs, from impression intake to delivery.",
        challenge: "Lab cases were tracked on spreadsheets with no visibility for clinics.",
        solution: "A case pipeline with stage tracking, due-date alerts and clinic updates.",
        platform: "Web Application",
        tags: ["Case Tracking", "Work Orders"],
    },
    {
        slug: "education-management",
        title: "Academia LMS",
        industry: "Education",
        image: "/portfolio_mockup_2.png",
        summary: "A learning and student-management platform with courses, progress tracking and automated grading.",
        challenge: "Admissions, grading and student records were handled by hand.",
        solution: "A student information system with course delivery and automated grading.",
        platform: "Web Application",
        tags: ["SIS", "Automated Grading"],
    },
    {
        slug: "fashion-ecommerce",
        title: "Avant Fashion Store",
        industry: "Retail",
        image: "/portfolio_mockup_4.png",
        summary: "A premium fashion e-commerce storefront with curated looks, fast checkout and an easy-to-run admin.",
        challenge: "A boutique brand needed an online store that felt as premium as its products.",
        solution: "An editorial storefront with complete-the-look upsells and streamlined checkout.",
        platform: "E-commerce Website",
        tags: ["E-commerce", "Fashion UI"],
    },
    {
        slug: "operations-dashboard",
        title: "Operations Dashboard",
        industry: "Distribution",
        image: "/software_showcase.png",
        summary: "Inventory, orders and revenue analytics for a wholesale distributor, in one live dashboard.",
        challenge: "Stock and order data lived in separate systems with day-old reports.",
        solution: "A unified dashboard with live inventory, order processing and KPIs.",
        platform: "Web Dashboard",
        tags: ["Inventory", "Analytics"],
    },
    {
        slug: "finance-app",
        title: "Personal Finance App",
        industry: "Fintech",
        image: "/portfolio_mockup_1.png",
        summary: "A clean mobile banking experience for tracking balances, spending and transactions on the go.",
        challenge: "Users needed a simple way to see balances and spending in one place.",
        solution: "A cross-platform app with account overview and categorised transactions.",
        platform: "iOS & Android",
        tags: ["Mobile", "Fintech UI"],
    },
    {
        slug: "studio-portfolio",
        title: "Creative Studio Website",
        industry: "Creative",
        image: "/portfolio_mockup_3.png",
        summary: "A gallery-led portfolio site for a visual studio, built to load fast and showcase work beautifully.",
        challenge: "The studio's work was hidden behind a slow, template-based site.",
        solution: "A custom, image-first website with an easy CMS for new projects.",
        platform: "Website + CMS",
        tags: ["Web Design", "CMS"],
    },
]

export const services = [
    {
        title: "Custom Software Development",
        text: "ERP, CRM and management systems shaped around the way your business actually runs.",
    },
    {
        title: "Web Application Development",
        text: "Fast, secure web platforms and portals built on modern frameworks and tuned for scale.",
    },
    {
        title: "Mobile App Development",
        text: "Cross-platform iOS and Android apps that feel native and grow with your user base.",
    },
    {
        title: "UI/UX & Product Design",
        text: "Research-led interfaces and design systems that make complex products simple to use.",
    },
    {
        title: "E-commerce Solutions",
        text: "Storefronts, catalogues and checkout flows that turn browsers into repeat customers.",
    },
    {
        title: "Cloud, DevOps & Support",
        text: "Deployment pipelines, monitoring and ongoing maintenance that keep your product healthy.",
    },
]

// NOTE: placeholder figures carried over from the previous site. Replace with Zybrotech's real numbers.
export const stats = [
    { value: 3, suffix: "+", label: ["Years Proven Industry", "Experience"] },
    { value: 9, suffix: "+", label: ["Industries", "Served"] },
    { value: 20, suffix: "+", label: ["Projects Delivered", "Successfully"] },
    { value: 10, suffix: "+", label: ["Skilled", "Professionals"] },
    { value: 100, suffix: "%", label: ["Client", "Satisfaction"] },
]

export const team = [
    { name: "Dishan", role: "Full Stack Developer", image: "/dishan_full stack developer new.png" },
    { name: "Nishal", role: "Backend Developer", image: "/nishan_backend developer.png" },
    { name: "Farseen", role: "Angular Developer", image: "/farseen_angular developer.png" },
    { name: "Muhsin", role: "UI/UX Designer", image: "/Muhsin_ uiux_designer - Copy new.png" },
    { name: "Shammas", role: "Full Stack Developer", image: "/Shammas_full stack developer_new.png" },
]

/**
 * Client testimonials. Add real quotes here and the "What our impact looks like"
 * section on the home page will render automatically. Left empty on purpose so no
 * invented quotes go live.
 */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = []
