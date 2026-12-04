/* English content — Lina Kaldanova personal website.
 * ALL visitor-facing text lives here (and in ru.js / kk.js with the SAME keys).
 * Placeholders in {curly} braces are filled in by JavaScript.
 * Facts come only from Lina.
 */
window.SITE_CONTENT = window.SITE_CONTENT || {};
window.SITE_CONTENT.en = {
  meta: {
    htmlLang: "en",
    langName: "English",
    langShort: "ENG",
    ogLocale: "en_US",
    titles: {
      journey: "Lina Kaldanova — Information Systems student at KBTU",
      cv: "Classic view — Lina Kaldanova",
      privacy: "Privacy — Lina Kaldanova",
      notFound: "Page not found — Lina Kaldanova"
    },
    descriptions: {
      journey: "Lina Kaldanova, 3rd-year Information Systems student at KBTU in Almaty: education, courses, projects, hobbies and future plans.",
      cv: "Classic view of Lina Kaldanova's profile: KBTU education, courses, skills, team projects, activities and contacts on one printable page.",
      privacy: "What Lina Kaldanova's website shows and doesn't show, what it stores (only your language choice), how the contact form works and how to ask for removal.",
      notFound: "This page doesn't exist on Lina Kaldanova's website. Go back to the journey or open the classic view."
    }
  },

  ui: {
    skipToContent: "Skip to main content",
    navJourney: "Journey",
    navCv: "Classic view",
    navPrivacy: "Privacy",
    mainNav: "Site pages",
    langSwitcher: "Choose language",
    openTerminal: "Open terminal",
    closeTerminal: "Close terminal",
    skipJourney: "Skip the journey — show the classic view",
    keyboardHint: "Tip: use the arrow keys to move, or press ` to open the terminal.",
    chapterNav: "Journey chapters",
    goToChapter: "Go to chapter: {name}",
    coursesCollected: "Courses collected: {n} / {total}",
    startJourney: "Start the journey",
    pauseMotion: "Pause animation",
    playMotion: "Play animation",
    backToTop: "Back to the start",
    printCv: "Print this page",
    externalLink: "(opens in a new tab)",
    noscript: "This site needs JavaScript to show its content. You can still write to Lina at l_kaldanova@kbtu.kz.",
    footer: "© 2026 Lina Kaldanova. Built with HTML, CSS, JavaScript and GSAP."
  },

  hero: {
    name: "Lina Kaldanova",
    kicker: "Information Systems · KBTU · Almaty",
    firstName: "Lina",
    lastName: "Kaldanova",
    ring: "3RD-YEAR STUDENT • KBTU • ALMATY • INFORMATION SYSTEMS • ",
    role: "3rd-year Information Systems student at KBTU",
    intro: "My road goes from a school in Kaskelen, through IT at KBTU, toward a master's degree in management. Scroll and walk it with me."
  },

  journey: {
    chapters: [
      { id: "start",    navLabel: "Start",      place: "Almaty, 2026" },
      { id: "school",   navLabel: "School",     place: "Kaskelen" },
      { id: "kbtu",     navLabel: "KBTU",       place: "Almaty" },
      { id: "courses",  navLabel: "Courses",    place: "KBTU · level by level" },
      { id: "projects", navLabel: "Projects",   place: "Team work" },
      { id: "hobbies",  navLabel: "Off-screen", place: "Evening" },
      { id: "future",   navLabel: "Future",     place: "Next stop: Italy" },
      { id: "contact",  navLabel: "Contact",    place: "Postcard" }
    ]
  },

  education: {
    title: "Education",
    school: {
      title: "Where it started",
      name: "KursAnt private school",
      city: "Kaskelen",
      result: "Graduated with honours",
      text: "I studied at KursAnt, a private school in Kaskelen, and graduated with honours."
    },
    university: {
      title: "Kazakh-British Technical University (KBTU)",
      school: "School of Information Technology and Engineering (SITE)",
      programme: "Information Systems, bachelor's degree",
      since: "2024",
      year: "Currently in 3rd year",
      text: "In 2024 I started a bachelor's degree in Information Systems at KBTU's School of Information Technology and Engineering. Now I'm in my 3rd year."
    },
    labels: {
      programme: "Programme",
      school: "School",
      started: "Started",
      year: "Year"
    }
  },

  courses: {
    title: "Courses I've collected",
    completedTitle: "Completed",
    currentTitle: "Studying now (autumn 2026)",
    nextTitle: "Next semester (spring 2027)",
    note: "Short descriptions of what each course covered.",
    completed: [
      { name: "Programming Principles 1–2", desc: "Programming basics: variables, conditions, loops, functions and working with data." },
      { name: "Algorithms and Data Structures", desc: "Sorting and searching, lists, trees, graphs and algorithm complexity." },
      { name: "Object-Oriented Programming and Design", desc: "Classes, inheritance, encapsulation and design patterns." },
      { name: "Databases", desc: "Relational database design, SQL and normalisation." },
      { name: "Web Development", desc: "Front end and back end of web applications; final team project: MoodFlix." },
      { name: "IT Infrastructure and Computer Networks", desc: "Networks, protocols and server infrastructure." },
      { name: "Discrete Structures", desc: "Logic, sets, combinatorics and graphs." },
      { name: "Statistics", desc: "Descriptive statistics, probability and data analysis." },
      { name: "IT Audit (elective)", desc: "Auditing information systems: controls, risks and compliance with standards." }
    ],
    current: [
      "Software Engineering",
      "Basics of Information Systems",
      "Fundamentals of Business for Information Systems",
      "Cyber Security Fundamentals",
      "Introduction to Financial Mathematics",
      "Volunteering Activity Services"
    ],
    next: [
      "Backend Framework (Spring)",
      "Enterprise Architecture",
      "Fundamentals of Risk Management",
      "Introduction to Business Management",
      "Field Projects for Information Systems"
    ]
  },

  skills: {
    title: "Skills unlocked",
    items: ["Python", "C++", "Java", "Django"]
  },

  projects: {
    title: "What I build with my team",
    labels: {
      status: "Status",
      stack: "Stack",
      role: "My role",
      link: "View on GitHub"
    },
    items: [
      {
        id: "moodflix",
        name: "MoodFlix",
        status: "Completed",
        context: "Team project for the Web Development course (team of 3)",
        desc: "A web app that recommends movies based on your mood, with a watchlist, ratings, reviews and a user profile.",
        stack: ["Angular", "Django REST Framework", "JWT"],
        role: "Our team of three worked on every part of the app together.",
        link: "",
        linkNote: "The code isn't public because the repository contains personal data of the team."
      },
      {
        id: "almapass",
        name: "AlmaPass",
        status: "In progress",
        context: "Team project",
        desc: "An events platform for Almaty: an event catalogue with filters, QR-code check-in that gives an NFT as proof of attendance, and loyalty levels with discounts.",
        stack: ["Django", "PostgreSQL", "Angular", "Solidity (Polygon testnet)"],
        role: "I work on all parts of the platform together with the team.",
        link: "https://github.com/Noth1ngsnew/AlmaPass",
        linkNote: ""
      }
    ]
  },

  activities: {
    title: "Achievements and activities",
    items: [
      { title: "School diploma with honours", desc: "Graduated from KursAnt private school, Kaskelen." },
      { title: "DMU Kazakhstan grant, 2nd round", desc: "In 11th grade I advanced to the second round of the bachelor's grant competition at De Montfort University Kazakhstan (Almaty)." },
      { title: "Volunteering", desc: "At school I volunteered with the Almaty Volunteers League (its name at the time). At KBTU I'm taking the Volunteering Activity Services course." },
      { title: "Math olympiads and competitions", desc: "Took part in math olympiads and competitions during my school years." }
    ]
  },

  hobbies: {
    title: "When the laptop is closed",
    text: "Music, movement, something sweet from the oven, and a good story on screen.",
    items: [
      { id: "music",  title: "Music",  desc: "I love music and listen to many different genres." },
      { id: "dance",  title: "Dancing", desc: "I love to dance." },
      { id: "baking", title: "Baking", desc: "I love baking." },
      { id: "screen", title: "K-dramas, anime and series", desc: "From K-dramas to anime and TV series." },
      { id: "heroes", title: "Superhero films", desc: "I'm a big Marvel fan." }
    ]
  },

  future: {
    title: "Where the road goes next",
    text: "I plan to do a master's degree in management, most likely in Italy. My goal is to combine my technical background in information systems with managing projects and teams.",
    pathTitle: "My path between IT and business",
    path: [
      { when: "Done",        items: ["IT Audit"] },
      { when: "Now",         items: ["Introduction to Financial Mathematics", "Fundamentals of Business for Information Systems"] },
      { when: "Spring 2027", items: ["Fundamentals of Risk Management", "Introduction to Business Management"] },
      { when: "Next",        items: ["IT Project Management"] }
    ]
  },

  contact: {
    title: "Send me a postcard",
    text: "Want to talk about studies, projects or teamwork? Fill in the postcard — it opens your email app with the message ready to send.",
    links: {
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub"
    },
    emailAddress: "l_kaldanova@kbtu.kz",
    linkedinUrl: "https://www.linkedin.com/in/lina-kaldanova-53ab033b1/",
    githubUrl: "https://github.com/Linakbtu",
    copyEmail: "Copy email",
    copied: "Email copied",
    copyFailed: "Couldn't copy — please select the address manually.",
    form: {
      legend: "Postcard to Lina",
      name: "Your name",
      email: "Your email",
      message: "Message",
      submit: "Send postcard",
      mailName: "Name",
      mailEmail: "Email",
      subject: "Message from your website — {name}",
      required: "required",
      errors: {
        summary: "Please fix the highlighted fields.",
        nameRequired: "Please enter your name.",
        nameTooLong: "Name must be 80 characters or fewer.",
        emailRequired: "Please enter your email.",
        emailInvalid: "Please enter a valid email, e.g. name@example.com.",
        messageRequired: "Please write a message.",
        messageTooShort: "Message must be at least 10 characters.",
        messageTooLong: "Message must be 1000 characters or fewer.",
        mailtoTooLong: "This message is too long for your email app to open. Please shorten it, or copy the address above and write from your own email."
      },
      success: "Your email app should open now. If nothing happened, write to l_kaldanova@kbtu.kz.",
      privacyNote: "Nothing is sent to or stored on this website."
    }
  },

  privacy: {
    title: "Privacy statement",
    updated: "Last updated: December 2026",
    sections: [
      { title: "What this site shows", text: "My name, my university, programme, courses, projects, hobbies and professional links (email, LinkedIn, GitHub). Also my previous school and its town, my achievements and volunteering, and my plans for the future." },
      { title: "What it doesn't show", text: "My photo, phone number, home address, grades, student ID or any documents. Members of my project teams are not named; the AlmaPass link shows the repository owner's GitHub username, with their permission." },
      { title: "Cookies and storage", text: "This site has no analytics, advertising or tracking. It only remembers your language choice in your browser (localStorage). The hosting provider, InfinityFree, may set a technical cookie that protects the site from bots." },
      { title: "Contact form", text: "The form doesn't send anything to a server. It checks what you typed and opens your own email app with the message filled in." },
      { title: "Questions or removal requests", text: "Write to l_kaldanova@kbtu.kz." }
    ]
  },

  terminal: {
    title: "LK terminal",
    prompt: "guest@lina:~$",
    inputLabel: "Type a command",
    welcome: "Welcome to Lina's terminal. Type help to see the commands.",
    chipsLabel: "Quick commands",
    unknown: "Command not found: {cmd}. Type help.",
    langUsage: "Usage: lang kk | lang ru | lang en",
    langChanged: "Language switched to English.",
    help: {
      title: "Available commands:",
      help: "list these commands",
      about: "who I am",
      education: "school, university and achievements",
      courses: "courses I've completed, take now and will take next",
      projects: "my team projects",
      skills: "languages and frameworks",
      hobbies: "what I do off-screen",
      future: "my plans",
      contact: "how to reach me",
      lang: "switch language: lang kk | ru | en",
      clear: "clear the screen",
      exit: "close the terminal"
    },
    eggs: {
      bake: "Preheating the oven... done. Here's a virtual cake for you: 🍰",
      dance: "Music on. The LK coin is dancing!",
      sudo: "Nice try 🙂 You don't need admin rights here.",
      hello: "Hi! Nice to meet you."
    }
  },

  notFound: {
    title: "This road doesn't exist",
    text: "The page you're looking for isn't here. Let's go back to the start of the journey.",
    back: "Back to the journey",
    cv: "Open the classic view"
  }
};
