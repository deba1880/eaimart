import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Admin user
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@eaiacademy.com" },
    update: {},
    create: { name: "Admin User", email: "admin@eaiacademy.com", password: adminPassword, role: "ADMIN" },
  });

  // Course categories
  const categories = await Promise.all([
    prisma.courseCategory.upsert({ where: { slug: "technology" }, update: {}, create: { name: "Technology", slug: "technology", icon: "Monitor", color: "from-indigo-600 to-purple-600", description: "Web dev, AI/ML, Cloud, DevOps, Cybersecurity" } }),
    prisma.courseCategory.upsert({ where: { slug: "marketing" }, update: {}, create: { name: "Marketing", slug: "marketing", icon: "TrendingUp", color: "from-rose-600 to-pink-600", description: "Digital Marketing, SEO, Social Media, Analytics" } }),
    prisma.courseCategory.upsert({ where: { slug: "business" }, update: {}, create: { name: "Business", slug: "business", icon: "Briefcase", color: "from-amber-600 to-orange-600", description: "MBA, Finance, Strategy, Leadership" } }),
    prisma.courseCategory.upsert({ where: { slug: "mechanical" }, update: {}, create: { name: "Mechanical", slug: "mechanical", icon: "Settings", color: "from-emerald-600 to-teal-600", description: "CAD/CAM, Manufacturing, Thermodynamics, Robotics" } }),
    prisma.courseCategory.upsert({ where: { slug: "electrical" }, update: {}, create: { name: "Electrical", slug: "electrical", icon: "Zap", color: "from-cyan-600 to-blue-600", description: "Circuit Design, Power Systems, PLC, IoT" } }),
  ]);

  const [tech, mktg, biz, mech, elec] = categories;

  const curriculum = [
    { section: "Getting Started", lessons: [{ title: "Course Introduction", duration: "5 min", free: true }, { title: "Setup Your Environment", duration: "15 min", free: true }] },
    { section: "Core Concepts", lessons: [{ title: "Fundamentals Deep Dive", duration: "45 min", free: false }, { title: "Hands-on Practice", duration: "60 min", free: false }] },
    { section: "Advanced Topics", lessons: [{ title: "Advanced Techniques", duration: "50 min", free: false }, { title: "Real-world Project", duration: "90 min", free: false }] },
    { section: "Capstone Project", lessons: [{ title: "Project Walkthrough", duration: "120 min", free: false }, { title: "Review & Deployment", duration: "45 min", free: false }] },
  ];

  const highlights = ["Build real-world projects from scratch", "Industry-recognized certificate", "Lifetime access to course materials", "Live Q&A sessions with instructor", "Source code & resources included", "Money-back guarantee"];

  // Technology courses
  const courses = [
    { title: "Full-Stack Web Development with React & Next.js", slug: "fullstack-react-nextjs", categoryId: tech.id, price: 8999, discountPrice: 4999, level: "Intermediate", duration: "48 hours", shortDesc: "Master React, Next.js 14, TypeScript, Tailwind CSS, and PostgreSQL to build production-grade web apps.", longDesc: "This comprehensive full-stack course takes you from React fundamentals all the way to deploying production Next.js applications. You will build 5 real-world projects including an e-commerce platform, a SaaS dashboard, and a social media app.\n\nBy the end of this course, you'll be able to:\n• Build complete full-stack applications with Next.js 14\n• Design pixel-perfect UIs with Tailwind CSS\n• Handle authentication, databases, and payments\n• Deploy your apps to Vercel and manage CI/CD pipelines", instructorName: "Arjun Mehta", instructorBio: "Senior Software Engineer at Razorpay with 8 years experience in full-stack development. Built products used by millions.", featured: true, published: true },
    { title: "Machine Learning & AI with Python", slug: "machine-learning-python", categoryId: tech.id, price: 9999, discountPrice: 5999, level: "Intermediate", duration: "52 hours", shortDesc: "Learn ML algorithms, neural networks, NLP, and computer vision with Python, TensorFlow, and scikit-learn.", longDesc: "A hands-on machine learning course covering supervised and unsupervised learning, deep learning with TensorFlow, NLP with transformers, and computer vision with OpenCV.\n\nYou'll work on real datasets and build 6 complete AI projects.", instructorName: "Dr. Priya Nair", instructorBio: "AI Research Scientist at IIT Bombay. PhD in Computer Vision. Published 12 papers in top ML conferences.", featured: true, published: true },
    { title: "Digital Marketing Mastery", slug: "digital-marketing-mastery", categoryId: mktg.id, price: 6999, discountPrice: 3499, level: "Beginner", duration: "32 hours", shortDesc: "Master SEO, Google Ads, Meta Ads, email marketing, and analytics to grow any business online.", longDesc: "Become a complete digital marketer with this all-in-one course. Learn how to drive organic traffic, run profitable ad campaigns, and measure everything with analytics.\n\nIncludes real campaign walkthroughs and a certificate recognized by top agencies.", instructorName: "Sneha Kapoor", instructorBio: "Head of Digital at Zomato. 10 years in digital marketing. Managed ₹50Cr+ in annual ad budgets.", featured: true, published: true },
    { title: "Growth Hacking & Performance Marketing", slug: "growth-hacking-performance-marketing", categoryId: mktg.id, price: 7499, discountPrice: 3999, level: "Intermediate", duration: "28 hours", shortDesc: "Learn data-driven growth strategies, funnel optimization, A/B testing, and viral loops used by startups.", longDesc: "The exact growth playbook used by India's fastest-growing startups. Covers acquisition, activation, retention, and referral loops with real case studies from Swiggy, CRED, and more.", instructorName: "Rohan Sharma", instructorBio: "Growth Lead at Meesho. Previously at Paytm. Expert in product-led growth and performance marketing.", featured: false, published: true },
    { title: "Business Management & Strategy (MBA Essentials)", slug: "business-management-strategy", categoryId: biz.id, price: 7999, discountPrice: 3999, level: "Beginner", duration: "40 hours", shortDesc: "Core MBA concepts: strategy, finance, operations, leadership, and entrepreneurship — taught in plain English.", longDesc: "Get the most valuable insights from a top MBA program without the debt. This course covers Porter's Five Forces, financial modeling, organizational behavior, supply chain management, and startup frameworks used at BCG and McKinsey.", instructorName: "CA Vikram Rao", instructorBio: "Former BCG consultant and IIM-A alumni. Teaches business strategy to 20,000+ professionals.", featured: true, published: true },
    { title: "Financial Modelling & Valuation", slug: "financial-modelling-valuation", categoryId: biz.id, price: 8499, discountPrice: 4499, level: "Intermediate", duration: "36 hours", shortDesc: "Build DCF models, LBO models, and comparable company analyses. Prepare for investment banking roles.", longDesc: "Become an expert in Excel-based financial modeling. Build investment banking quality models from scratch, learn valuation methods, and practice with real companies listed on NSE/BSE.", instructorName: "Aditya Joshi", instructorBio: "VP Investment Banking at HDFC Securities. CFA Charterholder. Trained 500+ finance professionals.", featured: false, published: true },
    { title: "AutoCAD & SolidWorks for Mechanical Design", slug: "autocad-solidworks-mechanical", categoryId: mech.id, price: 6999, discountPrice: 3499, level: "Beginner", duration: "38 hours", shortDesc: "Master 2D drafting with AutoCAD and 3D modeling with SolidWorks for manufacturing and product design.", longDesc: "Industry-standard CAD tools used by Tata Motors, Mahindra, and L&T. Create professional engineering drawings, simulate assemblies, and prepare files for CNC and 3D printing.", instructorName: "Suresh Patil", instructorBio: "Design Engineer at Mahindra & Mahindra. 12 years in mechanical design. Certified SolidWorks Expert (CSWE).", featured: false, published: true },
    { title: "PLC Programming & Industrial Automation", slug: "plc-programming-automation", categoryId: elec.id, price: 7499, discountPrice: 3999, level: "Intermediate", duration: "34 hours", shortDesc: "Program Siemens S7 and Allen-Bradley PLCs for industrial automation, SCADA, and HMI systems.", longDesc: "Practical PLC programming course covering ladder logic, structured text, function block diagrams, and SCADA integration. Used by engineers at BHEL, Siemens, and ABB.", instructorName: "Rajesh Kumar", instructorBio: "Senior Automation Engineer at Siemens India. 15+ years in industrial automation across 40+ projects.", featured: true, published: true },
    { title: "Circuit Design & PCB Layout with Altium", slug: "circuit-design-pcb-altium", categoryId: elec.id, price: 7999, discountPrice: 4499, level: "Intermediate", duration: "42 hours", shortDesc: "Design professional PCBs with Altium Designer. From schematic capture to DFM-ready Gerber files.", longDesc: "End-to-end PCB design course. Design a 4-layer PCB from scratch, learn high-speed design rules, power integrity analysis, and prepare designs for manufacturing.", instructorName: "Karthik Reddy", instructorBio: "Hardware Engineer at Qualcomm India. 9 years in PCB design and embedded systems.", featured: false, published: true },
    { title: "Robotics Engineering with ROS2", slug: "robotics-ros2", categoryId: mech.id, price: 9499, discountPrice: 5499, level: "Advanced", duration: "44 hours", shortDesc: "Build autonomous robots with ROS2, Python, and Gazebo simulation. Covers SLAM, path planning, and control systems.", longDesc: "The most complete ROS2 robotics course in India. Build a full autonomous navigation stack from scratch, integrate sensors, implement SLAM algorithms, and simulate with Gazebo.", instructorName: "Dr. Anand Krishnan", instructorBio: "Robotics Researcher at IIT Madras. Founded a robotics startup. 10+ years in autonomous systems.", featured: false, published: true },
  ];

  for (const courseData of courses) {
    await prisma.course.upsert({
      where: { slug: courseData.slug },
      update: {},
      create: { ...courseData, curriculum, highlights, duration: courseData.duration, language: "English" },
    });
  }

  // Testimonials
  const testimonialData = [
    { name: "Priya Sharma", role: "Full-Stack Developer", company: "Infosys", rating: 5, content: "The React & Next.js course transformed my career. I went from zero to landing a ₹18 LPA role in 6 months. The projects are industry-relevant and the instructor is incredibly knowledgeable.", featured: true },
    { name: "Rahul Mehta", role: "Digital Marketing Lead", company: "Myntra", rating: 5, content: "Best digital marketing course I've taken. The SEO and analytics modules alone helped me double our organic traffic in 3 months. Highly recommended!", featured: true },
    { name: "Anjali Verma", role: "Mechanical Engineer", company: "Tata Motors", rating: 5, content: "The CAD course is exceptional. Real-world manufacturing projects, detailed theory, and a fantastic instructor. Got promoted within 2 months!", featured: true },
    { name: "Kiran Patel", role: "Business Analyst", company: "Deloitte", rating: 5, content: "The business strategy courses gave me frameworks I use daily at work. Concise, practical, and worth every rupee.", featured: true },
    { name: "Suresh Nair", role: "Electrical Engineer", company: "BHEL", rating: 5, content: "The PLC and power systems courses are on par with expensive university programs. The hands-on simulation exercises are outstanding.", featured: true },
    { name: "Deepika Roy", role: "Product Manager", company: "Flipkart", rating: 5, content: "The business and growth marketing courses fast-tracked my PM journey. The case studies are from actual Indian startups — truly relevant.", featured: true },
    { name: "Akash Singh", role: "ML Engineer", company: "Wipro", rating: 5, content: "Completed the ML course in 3 months. Got placed at Wipro AI team with a 40% salary hike. The TensorFlow projects were the real deal.", featured: false },
    { name: "Meera Iyer", role: "Automation Engineer", company: "ABB India", rating: 5, content: "The PLC course is exactly what I needed to move into industrial automation. Practical, hands-on, and industry relevant.", featured: false },
  ];

  for (const t of testimonialData) {
    const existing = await prisma.testimonial.findFirst({ where: { name: t.name, role: t.role } });
    if (!existing) {
      await prisma.testimonial.create({ data: t });
    }
  }

  console.log("✅ Seed complete!");
  console.log("   Admin login: admin@eaiacademy.com / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
