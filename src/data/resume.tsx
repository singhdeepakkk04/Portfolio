import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export interface ResumeData {
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  description: string;
  summary: string;
  avatarUrl: string;
  skillGroups: { title: string; skills: string[] }[];
  navbar: {
    href: string;
    icon: any;
    label: string;
    openInNewTab?: boolean;
  }[];
  contact: {
    email: string;
    tel: string;
    social: Record<string, {
      name: string;
      url: string;
      icon: any;
      navbar: boolean;
    }>;
  };
  work: {
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string | readonly string[];
  }[];
  leadership: {
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string | readonly string[];
  }[];
  education: {
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    start: string;
    end: string;
  }[];
  projects: {
    title: string;
    href: string;
    dates: string;
    active: boolean;
    description: string;
    technologies: string[];
    links: {
      type: string;
      href: string;
      icon: any;
    }[];
    image?: string;
    video?: string;
  }[];
  hackathons: {
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    mlh?: string;
    links: {
      title: string;
      icon: any;
      href: string;
    }[];
    win?: string;
    icon?: string;
  }[];
  startups: {
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string | readonly string[];
  }[];
  certifications: {
    title: string;
    issuer: string;
    date: string;
    logoUrl?: string;
    href?: string;
  }[];
  appreciations: {
    badge: string;
    date: string;
    message: string;
    authorName: string;
    authorTitle?: string;
    authorCompany?: string;
    linkedinUrl?: string;
  }[];
}

export const DATA: ResumeData = {
  name: "Deepak Singh",
  initials: "DS",
  url: "https://portfolio.getdeeepak04.workers.dev",
  location: "Mumbai, Maharashtra",
  locationLink: "https://www.google.com/maps/place/mumbai",
  description:
    "MBA Graduate, IIT Roorkee | Technologist turned Business Leader | Ready to take on Product Management, Strategy Consulting & Technical Leadership roles",
  summary:
    "I manage a portfolio of three to four product initiatives at a time. One has shipped, a custom **EMR platform** for eye-care hospitals is in UAT, two more are in build, and another begins shortly. On the EMR I am the sole PM: twenty-odd discovery sessions with ophthalmologists and clinical staff, translated into epics, features and user stories carrying the acceptance criteria and definition of done an engineering team could build against.\n\nAt **MAQ Software** I own the reporting roadmap for product and revenue metrics, set the measurement approach across those initiatives, and run the experimentation practice behind each product bet. Much of the role is translation: converting an ambiguous commercial question from Sales or Operations into a specification engineering can estimate, then holding scope and schedule once delivery is underway. One automation I drove returned **80+ analyst-hours a month** to a team that had been doing the work by hand.\n\nI work where the commercial question meets the data model, and I am equally at home on either side of it. When a Head of Sales asks for a number, the useful answer covers three things: whether that metric is the right proxy for the decision being made, whether the grain of the underlying tables supports the cut being requested, and what pipeline freshness and SLA mean for how far the figure should be trusted that morning. **Twilio Segment** and **Azure Data Engineer** certifications formalise part of that; three years owning production data platforms at **LTIMindtree** is where the rest of it came from. That is not a background I moved on from, it is half of how I make product decisions.\n\nI tend to spot a gap and then spend weekends closing it. Most recently: practising Business Analysts lose roughly half their document work to templates. I interviewed a group of them to confirm the pattern held, then built a **13-agent RAG system** that drafts those deliverables, fine-tuned on real BA artefacts. Product manager, architect and sole engineer on that one.",
  avatarUrl: "/mee.jpg",
  skillGroups: [
    {
      title: "Data & Analytics",
      skills: ["Azure Data Factory", "Databricks", "dbt", "Fabric", "Power BI", "PySpark", "Python", "Snowflake", "SQL", "Tableau"],
    },
    {
      title: "Cloud & Engineering",
      skills: ["Airflow", "AWS", "Azure", "Docker", "Talend"],
    },
    {
      title: "Product & Strategy",
      skills: ["A/B Testing", "Agile/Scrum", "Business Analysis", "Product Analytics", "Product Design", "Roadmapping", "Stakeholder Management", "System Design", "User Research"],
    },
    {
      title: "Tools",
      skills: ["Azure DevOps", "Confluence", "Excel", "Figma", "Git", "Jira"],
    },
  ] as { title: string; skills: string[] }[],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "deepaksingh4.iitr@gmail.com",
    tel: "+91 9167024095",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/deepaakk04/",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/deepak-singh-iitr/",
        icon: Icons.linkedin,

        navbar: true,
      },
      // Only real, personal profiles belong here. Every entry is published in
      // the JSON-LD `sameAs` array in the root layout, which tells search
      // engines "these accounts are the same person" -- so a placeholder or
      // someone else's handle is actively harmful, not just untidy.
    },
  },

  work: [
    {
      company: "Ascent Business Consulting",
      href: "https://www.ascentbusiness.com/",
      badges: [],
      location: "",
      title: "Techno-Functional Analyst",
      logoUrl: "/ascent.png",
      start: "Sep 2026",
      end: "",
      description: [],
    },
    {
      company: "MAQ Software",
      href: "https://maqsoftware.com/",
      badges: [],
      location: "Noida, India",
      title: "AI PM",
      logoUrl: "/maq.png",
      start: "May 2026",
      end: "Aug 2026",
      description: [
        "Own the reporting roadmap for **key product and revenue metrics**, turning open-ended questions from Product, Sales and Operations into a prioritised backlog and a Power BI layer those teams make decisions on - cutting insight TAT by **~35%** and pulling product decision cycles forward by **~2 weeks**.",
        "Drove delivery of an **AI-enabled product analytics automation platform** from problem statement to rollout - scaling reporting output **5x without adding headcount**, compressing dashboard preparation from **4-6 hours to under 15 minutes** and returning **80+ analyst-hours** a month to the team.",
        "Set the measurement approach across **3+ concurrent product initiatives** - defining which usage, funnel, retention and adoption metrics each one is judged on, and the segmentation and cohort cuts beneath them, improving delivery predictability by **~40%**.",
        "Run the experimentation practice for product bets - framing **A/B tests and campaign impact measurement**, and holding every output to the business question it was commissioned to answer, lifting insight acceptance by **~30%** and cutting post-analysis rework by **~2 weeks**.",
        "Sole PM on a custom **EMR platform** for eye-care hospitals, one of several concurrent projects - ran **20+ discovery sessions** with ophthalmologists and clinical staff and translated the findings into epics, features and user stories with explicit acceptance criteria and definition of done.",
        "Now steering that platform through build and **UAT**, with usage-analytics feedback loops designed in so clinical workflows can be tuned against adoption and training time once live.",
        "**Tools:** SQL, Power BI, Tableau, Python, Azure OpenAI, Azure DevOps, JIRA.",
      ],
    },
    {
      company: "MAQ Software",
      href: "https://maqsoftware.com/",
      badges: [],
      location: "Noida",
      title: "Technical Manager Intern",
      logoUrl: "/maq.png",
      start: "May 2025",
      end: "Jul 2025",
      description: [
        "Owned an **employee contribution scoring system** end to end - defined the star schema, the dimension and fact grain and the DDL behind it, giving the organisation an objective measure of individual impact and cutting the performance evaluation cycle by **40%**.",
        "Ran sprint delivery for a team of **4 developers** in Azure DevOps - decomposed epics into stories, set acceptance criteria, tracked velocity and cleared blockers, while a maintained dependency map cut integration issues by **60%**.",
        "Defined and delivered a **product KPI dashboard** used by **50+ people** - chose the cohort, segmentation and retention cuts it would answer, modelled them on a star schema, and accelerated product evaluation cycles by **40%**.",
        "Scoped and shipped an **AI-assisted metadata discovery framework** that auto-mapped source-to-target schemas and surfaced funnel drop-off points - cutting analytical TAT by **70%** and reducing manual workflows to under **30 minutes per source**.",
        "Built a **natural language product analytics interface using Azure OpenAI** - enabling Product and Business stakeholders to query revenue dashboards in plain English, eliminating **5+ analyst-hours weekly** and reducing ad-hoc data access TAT from **2-3 business days to under 10 minutes**.",
        "**Tools:** Python, SQL, Azure DevOps, Power BI, Figma, ADO MCP, Azure OpenAI.",
      ],
    },
    {
      company: "LTIMindtree",
      href: "https://www.ltimindtree.com/",
      badges: [],
      location: "Mumbai",
      title: "Product Data Engineer",
      logoUrl: "/ltim.avif",
      start: "Jun 2021",
      end: "May 2024",
      description: [
        "Owned the ingestion and transformation backbone for banking and retail clients at **~100GB daily** - **ADF** pipelines landing REST API, SFTP and relational sources into **ADLS Gen2**, then **Medallion** (bronze to silver to gold) transformations in **PySpark** on **Databricks** with partitioning and schema evolution.",
        "Became the analytics point of contact for **15+ business stakeholders** on large-scale banking datasets - translating their questions into SQL, reducing data-to-insight lag and powering the BI dashboards and revenue reports those teams ran on.",
        "Conducted **funnel analytics, cohort analysis, and user segmentation** on **500M+ monthly transaction records** using SQL and Python - identifying retention patterns, feature adoption signals, and growth opportunities to optimise product and campaign performance, with **99%+ pipeline SLA adherence**.",
        "Modelled dimension and fact tables for **retail POS** data driving automated sales-incentive calculation, and integrated legacy on-premise systems through **Talend** - resolving production data incidents in Jira at a **99% resolution rate**.",
        "Automated **end-to-end BI reporting pipelines for revenue, conversion, and performance metrics** - eliminating manual Excel-based reporting, cutting TAT by **80%** and saving **45+ analyst-hours per reporting month**.",
        "Held **99%+ data accuracy** across analytics pipelines with automated validation frameworks - cutting quality escalations by **~60%** and keeping product, revenue, and campaign reporting trustworthy.",
        "**Tools:** Azure Data Factory, ADLS Gen2, PySpark, Databricks, Talend, SQL, Python, Power BI, Jira.",
      ],
    },
    {
      company: "TheSmallDataStore",
      href: "https://thesmalldatastore.com/",
      badges: [],
      location: "Remote",
      title: "Data Engineer Intern",
      logoUrl: "/tsds.png",
      start: "Dec 2020",
      end: "May 2021",
      description: [
        "Defined the product scope directly with the **CEO and MD** - what to build, how, and why - before any of it existed.",
        "Ran field surveys across retail shops to locate the gap the product was meant to close, then wrote the **PRD, BRD and approach documents** that turned that research into a build plan.",
        "Modelled the **Universal Item Master** database from scratch - entities, ER relationships and cardinalities - and chose the technology stack it would run on.",
        "Wrote the **Python** web scrapers that kept the catalogue current, and automated ingestion from client stores with an **ELT framework**, replacing the manual upload process the product had been running on.",
        "Built the back end and managed storage on **MongoDB**.",
      ],
    },
    {
      company: "Cloud Counselage Pvt. Ltd.",
      href: "https://www.cloudcounselage.com/",
      badges: [],
      location: "Remote",
      title: "Technical Intern",
      logoUrl: "/cc.jpeg",
      start: "Mar 2020",
      end: "Jun 2020",
      description: [
        "Integrated **Citrix** collaboration tooling into the delivery workflow, increasing issue resolution speed by **50%**.",
        "Implemented a **convolutional neural network** in TensorFlow 2.0 for a colour recognition task.",
        "Contributed to the algorithms behind a **recommendation system** as a shadow ML engineer.",
        "Recognised as **best intern** with a Letter of Appreciation, for the work and for bringing peers up to speed.",
      ],
    },
  ],
  leadership: [
    {
      company: "Indian Institute of Technology, Roorkee",
      href: "https://doms.iitr.ac.in/",
      badges: [],
      location: "Roorkee, India",
      title: "Placement Cell Coordinator",
      logoUrl: "/iitr.svg",
      start: "Jul 2024",
      end: "May 2026",
      description: [
        "Led a cross-functional team to completely digitize and overhaul the centralized placement process for IIT Roorkee MBA.",
        "Spearheaded corporate relations and outreach, successfully onboarding multiple new brands and recruiters for campus placements.",
        "Conceptualized and directed the development of a centralized Placement Portal with Role-Based Access Control (RBAC), replacing fragmented Google Forms.",
        "Mentored junior coordinators and streamlined administrative operations, reducing manual verification time and overhead by over 60%.",
        "Fostered strong industry-academia partnerships, hosting pre-placement talks and leadership sessions to boost student employability.",
      ],
    },
  ],
  education: [
    {
      school: "Indian Institute of Technology, Roorkee",
      href: "https://doms.iitr.ac.in/",
      degree: "M.B.A.",
      logoUrl: "/iitr.svg",
      start: "2024",
      end: "2026",
    },
    {
      school: "Lokmanya Tilak College of Engineering (Mumbai University)",
      href: "https://ltce.in",
      degree: "B. Tech (CSE)",
      logoUrl: "/ltce.jpg",
      start: "2017",
      end: "2021",
    },

  ],
  projects: [
    {
      title: "RAGify",
      href: "https://pypi.org/project/ez-ragify/",
      dates: "Jan 2026 - Mar 2026",
      active: true,
      description:
        "An enterprise-grade GenAI orchestration platform with multi-tenant isolation, hybrid semantic + keyword search, anti-hallucination guardrails, and model-agnostic routing for cost-optimized inference.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Supabase",
        "LangChain",
        "OpenAI API",
        "TailwindCSS",
        "Shadcn UI",
      ],
      links: [],
      image: "/ragify.svg",
      video: "",
    },
    {
      title: "Prasnah Kosa: Market Research Platform",
      href: "https://www.thesmalldatastore.com/prasnah",
      dates: "2021",
      active: true,
      description:
        "Identified a gap for affordable, localized survey tools in India and built a full-stack survey intelligence platform from scratch. Featuring regional language support and demographic targeting, the product was successfully sold to an incumbent market research firm (TheSmallDataStore), validating the end-to-end business case from market gap analysis to product delivery.",
      technologies: ["Python", "Django", "PostgreSQL", "Railway", "REST API"],
      links: [
        {
          type: "Website",
          href: "https://www.thesmalldatastore.com/prasnah",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Live Product",
          href: "https://prasnah-kosa-production.up.railway.app/login",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/prasnah.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "V-Guard Big Idea",
      dates: "Sep - Oct 2025",
      location: "V-Guard",
      description:
        "National Finalist in the V-Guard Big Idea contest. Presented innovative solutions to real-world business challenges.",
      image:
        "/vguard.jpg",
      links: [
        {
          title: "Contest Details",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.vguard.in/contest/index.php/index",
        },
      ],
    },
    {
      title: "Aventura",
      dates: "Feb 2025",
      location: "IIM Lucknow",
      description:
        "Achieved 1st Runner Up in the National Business Plan Competition organized by Ecell, IIM Lucknow. Developed a comprehensive business strategy and financial model.",
      image:
        "/iim-lucknow.png",
      links: [
        {
          title: "Contest Details",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://unstop.com/competitions/aventura-2025-national-business-plan-competition-iim-lucknow-1362431",
        },
      ],
    },
    {
      title: "Consulting Knights",
      dates: "Jan 2025",
      location: "IIM Kashipur",
      description:
        "Secured 1st Runner-up in the National Case Study Competition organized by IIM Kashipur. Demonstrated strategic thinking and problem-solving skills in a high-pressure environment.",
      image:
        "/iim-kashipur.jpg",
      links: [
        {
          title: "Contest Details",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://unstop.com/competitions/consulting-knights-iim-kashipur-1325296",
        },
      ],
    },
    {
      title: "Trendsetter",
      dates: "Oct 2024",
      location: "DS Group",
      description:
        "National Finalist in the prestigious Trendsetter competition organized by DS Group. Competed against top B-school teams across the country.",
      image:
        "/ds.webp",
      links: [
        {
          title: "Contest Details",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://xathon.mettl.com/account/login/TrenDSetter04",
        },
      ],
    },
  ],
  startups: [
    {
      company: "Prasnah Kosa",
      href: "https://www.thesmalldatastore.com/prasnah",
      badges: [],
      location: "Remote",
      title: "Founder / Builder",
      logoUrl: "/prasnah.png",
      start: "2021",
      end: "2022",
      description: [
        "Identified a gap for affordable, localized survey tools in India.",
        "Built a full-stack survey intelligence platform from scratch.",
        "Successfully sold the product to an incumbent market research firm (TheSmallDataStore)."
      ],
    }
  ],
  certifications: [
    {
      title: "Microsoft Certified: Azure Data Fundamentals",
      issuer: "Microsoft",
      date: "Dec 2022",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
      href: "https://learn.microsoft.com/api/credentials/share/en-us/DeepakSingh-5065/EEF98E7E55824DAA?sharingId=77C7E962860A195C",
    },
    {
      title: "Microsoft Certified: Azure Data Engineer Associate",
      issuer: "Microsoft",
      date: "Feb 2023",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg",
      href: "https://learn.microsoft.com/api/credentials/share/en-us/DeepakSingh-5065/67EA9F7C2A0EE0B6?sharingId=77C7E962860A195C",
    },
    {
      title: "Twilio Segment Implementation Certification",
      issuer: "Twilio Segment",
      date: "Dec 2024",
      logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/twilio.svg",
      href: "https://verify.skilljar.com/c/57oihp277pvw",
    }
  ],
  appreciations: [
    {
      badge: "Great Job",
      date: "Nov 25, 2026",
      authorName: "Subhash Gurjar",
      authorTitle: "COO",
      authorCompany: "Ascent",
      linkedinUrl: "https://www.linkedin.com/in/subhash-gurjar-38506920/",
      message:
        "I am excited to acknowledge Deepak Singh for his exceptional contributions to our team. His dedication, creativity, and steadfast commitment to excellence have propelled our projects and inspired those around him. Deepak truly represents our company values and serves as a fantastic role model for everyone. Thank you, Deepak, for your hard work and for making a positive difference every day! Keep up the great work!",
    },
    {
      badge: "Thank You",
      date: "Dec 23, 2026",
      authorName: "Mayank Agarwal",
      authorTitle: "Business Analyst",
      authorCompany: "Ascent",
      linkedinUrl: "https://www.linkedin.com/in/mayank-agarwal-941273181/",
      message:
        "From being colleagues to becoming a good friend, you've been someone I can always count on. Whether it's tackling technical challenges or finding solutions, your knowledge, insights, and willingness to help always make a difference. A great personality, a genuinely kind heart, and a man full of knowledge. Keep inspiring and being the amazing person you are!",
    },
  ],
};
