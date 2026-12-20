// ============================================================
//  SITE CONTENT: edit everything here. Anything in [brackets]
//  is a spot for your info. The page builds itself from this.
//  Spots still in [brackets] are hidden on the live page, and
//  show up on their own once you fill them in.
// ============================================================
window.SITE = {
  email: "seamusmsommers@gmail.com",
  github: "https://github.com/Shazookie",
  linkedin: "https://www.linkedin.com/in/seamus-sommers-701701345",
  resumePdf: "#",          // e.g. "assets/Seamus-Sommers-Resume.pdf"
  resumeUpdated: "[Nov 2026]",

  marquee: ["HTML", "SCSS", "JavaScript", "C++", "R", "Bootstrap", "Leaflet", "Git", "AWS", "Jira", "Scrum", "IT support"],

  jobs: [
    { title: "ITS Helpdesk Technician", org: "Dynamic Campus · Steubenville, OH", dates: "Sep 2025 – present",
      desc: "Hardware, software and network support for students and staff across campus, and explaining the fix so it sticks. I handle 5–10 tickets a shift, and anything I can't fix I document in TOPdesk for the full-time staff.",
      tags: ["TOPdesk", "Troubleshooting", "Windows & macOS", "Customer support"] },
    { title: "Assistant PM & Front-end Dev", org: "Honey Tracker capstone · Franciscan", dates: "Aug 2026 – May 2027",
      desc: "Run weekly scrums in Jira and back up the team lead. Built 11 of the app's 17 pages and most of its look and feel.",
      tags: ["Jira", "Scrum", "HTML/SCSS", "Bootstrap", "Leaflet"] },
    { title: "Undergraduate Researcher", org: "Franciscan University · with Dr. Tyler Brown", dates: "Fall 2025 – 2026",
      desc: "Co-authored a published IEEE FIE 2026 paper on deadline extensions in CS courses. Chose which correlations to test and wrote the R analysis with Josh Fouch.",
      tags: ["R", "Statistics", "Research"] },
    { title: "Production Associate", org: "Brick Veteran · Wauwatosa, WI", dates: "Summers 2025–2026",
      desc: "Sorted and packed parts for Brick Veteran's LEGO replicas of military jets, choppers and tanks. Learned Studio and Part Designer there, and with my boss's permission designed two kits of my own, from design and instructions to ordering parts and bagging.",
      tags: ["Operations", "Studio", "Part Designer"] },
    { title: "Team Captain", org: "Franciscan Cross Country · NCAA D3", dates: "2025 & 2026 seasons",
      desc: "Captain for two years: lead early practices, mentor younger runners, and keep the team pointed at a PAC title. School record holder in the 3000m steeplechase (9:42).",
      tags: ["Leadership", "Mentoring"] }
  ],

  tools: [
    { name: "Languages", color: "yellow", items: ["HTML", "CSS / SCSS", "JavaScript", "R", "6502 assembly", "VHDL", "C++"] },
    { name: "Web", color: "pink", items: ["Bootstrap", "Leaflet", "Stripe", "Responsive design"] },
    { name: "Tools & process", color: "blue", items: ["Git & GitHub", "Jira", "Agile / Scrum", "Excel", "Google Workspace"] },
    { name: "Support", color: "yellow", items: ["Windows", "macOS", "TOPdesk", "Ad Astra", "Microsoft Teams"] }
  ],

  // status: "shipped" | "progress" | "archived". caseStudy: "<sheet id>" adds a button in the pop-up that opens that full page; gallery: images shown in the pop-up.
  projects: [
    { id: "honey", title: "Honey Tracker", status: "progress", year: "2026–27", shot: "Honey Tracker home page", img: "assets/img/ht-live.jpg", tint: "blue",
      blurb: "Traces a jar of honey back to its farm and hives. I built 11 of its 17 pages.",
      summary: "Senior capstone web app for our client, Mr. Gallic. As assistant PM I run weekly scrums and Jira; as a front-end dev I built 11 of 17 pages and most of the look and feel with Eljay.",
      stack: ["HTML", "SCSS", "Bootstrap", "JavaScript", "Leaflet", "Stripe"], role: "Assistant PM · front-end dev", caseStudy: "caseStudy", storyLabel: "read the case study →",
      gallery: [{ src: "assets/img/ht-live.jpg", alt: "Honey Tracker home page" }, { src: "assets/img/ht-wire.jpg", alt: "September wireframe" }, { src: "assets/img/ht-market.jpg", alt: "Marketplace page" }],
      links: [{ label: "live site ↗", href: "http://78.138.0.18" }, { label: "github ↗", href: "https://github.com/jimenezeljay/Honey-Tracer-Project" }] },
    { id: "ieee", title: "IEEE FIE Paper", status: "shipped", year: "2026", shot: "The paper on IEEE Xplore", img: "assets/img/fie-xplore.jpg", tint: "pink",
      blurb: "Published research on deadline extensions in CS courses. I helped run the R analysis.",
      summary: "Published in the 2026 IEEE Frontiers in Education Conference, with Dr. Tyler Brown, Joshua Fouch, Noah Kelly and Ian McCurdy. We studied a two-extension policy across five CS courses (120 students, 104 surveys). I helped analyze the data, chose which correlations to test, and wrote R scripts with Josh.",
      stack: ["R", "Statistics", "Research"], role: "Co-author · data analysis",
      links: [{ label: "read it on IEEE Xplore ↗", href: "https://doi.org/10.1109/FIE68827.2026.11807076" }] },
    { id: "mop", title: "Mop Mania", status: "shipped", year: "2026", shot: "Mop Mania Ultra Deluxe title screen", img: "assets/img/mop-title.jpg", tint: "yellow",
      blurb: "A text RPG I made with Josh Fouch and Eljay Jimenez, now in my Ultra Deluxe edition. Plays in your browser.",
      summary: "Mop Mania: The Purging of Le' Hospitale started as a C++ text RPG by Josh, Eljay and me that only ran on Windows. Ultra Deluxe is my edition, now on Version 12: bug fixes, a distinct effect for every move, Putrid's snake minigame, and a build that runs on Mac, Linux and any browser.",
      stack: ["C++", "Web build"], role: "Co-creator · Ultra Deluxe edition", caseStudy: "caseStudyMop", storyLabel: "play it here →",
      links: [{ label: "github ↗", href: "https://github.com/Shazookie/Mop-Mania-Ultra-Deluxe" }] },
    { id: "bv", title: "Brick Veteran", status: "shipped", year: "2025–26", shot: "The finished record player and Kartause builds side by side", img: "assets/img/bv-builds.jpg", tint: "blue",
      blurb: "Brick Veteran makes LEGO replicas of military jets, choppers and tanks. I designed two kits of my own there, start to finish.",
      summary: "Brick Veteran makes high-quality LEGO replicas of military equipment: jets, planes, choppers and tanks. My time there taught me Studio and Part Designer and gave me a passion for designing. With my boss's permission, I took on a passion project: small replicas of one of my favorite albums and one of my favorite churches, the Kartause. I did it all, from the design and instructions to ordering the parts, getting the graphics, helping print the parts, and bagging.",
      stack: ["Studio", "Part Designer", "Instructions", "Sourcing"], role: "Production Associate · kit designer", caseStudy: "caseStudyBv", storyLabel: "see the full build →",
      gallery: [{ src: "assets/img/bv-render-rp-final.jpg", alt: "Render of The Happy Fits record player kit" }, { src: "assets/img/bv-ch2.jpg", alt: "The real Kartause kit" }, { src: "assets/img/bv-kits.jpg", alt: "Both kits bagged with instructions" }],
      links: [] },
    { id: "rattaxi", title: "RAT TAXI", status: "progress", year: "2026", shot: "Driving the rat taxi through Drainville at night", img: "assets/img/rt-drive.jpg", tint: "pink",
      blurb: "A 3D browser game where you drive a rat's taxi: drift, chain fares and pay off the mob.",
      summary: "My own 3D driving game, built with Claude as my coding partner while I designed the gameplay, cities, characters and story. You drive a cab through a rat city at night, drifting through tight turns and chaining fares back to back for bigger payouts, then spend the cash on garage upgrades. There's free roam and a story mode about a tough rat from the Bronks working off his taxi and his debt to the rat mob. Still in progress, with more cities and chapters on the way. Inspired by the game-jam game Rat Taxi on itch.io.",
      stack: ["JavaScript", "three.js", "Web Audio", "Claude"], role: "Game design & direction",
      gallery: [{ src: "assets/img/rt-drive.jpg", alt: "Free roam: the taxi driving past a park at night" }, { src: "assets/img/rt-menu.jpg", alt: "The garage menu with cities and upgrades" }],
      links: [{ label: "play it ↗", href: "rat-taxi/" }] },
    { id: "site", title: "This Site", status: "progress", year: "2026", shot: "this page!", tint: "pink",
      blurb: "Built with Claude as my coding partner. I directed the design and content.",
      summary: "My portfolio, built with Claude (AI) writing most of the code while I picked the direction, content and every design call. Riso-print look with pop-art glitches, dark mode, and motion you can pause.",
      stack: ["HTML", "CSS", "JavaScript", "Claude"], role: "Design direction & content",
      links: [{ label: "github ↗", href: "https://github.com/Shazookie" }] }
  ],

  posts: [
    { title: "This site is live", deck: "How I built my portfolio with an AI coding partner.", date: "[Dec 2026]", tags: ["webdev", "update"], tint: "yellow",
      body: ["[Your post text goes here. Each string in this list is one paragraph.]", "[More text.]"],
      quote: "[a pull quote, zine style]" },
    { title: "Porting Mop Mania to the browser", deck: "[What it took to get my game running on the web.]", date: "[date]", tags: ["games", "code"], tint: "blue",
      body: ["[Post text.]"] },
    { title: "[Honors paper title]", deck: "[An honors essay, e.g. on The Brothers Karamazov.]", date: "[date]", tags: ["literature"], tint: "pink",
      body: ["[Post text.]"] },
    { title: "Featured in Franciscan Magazine", deck: "I was the Student-Athlete Spotlight in the Autumn 2026 issue.", date: "Sep 2026", tags: ["running"], tint: "yellow",
      cover: "assets/img/xc-spotlight-photo.jpg", coverAlt: "Racing in a Franciscan cross country meet",
      body: ["Franciscan Magazine picked me for the Student-Athlete Spotlight in its Autumn 2026 issue. Here's the spotlight, plus my full answers to their questions."],
      facts: [["Hometown", "Muskego, Wisconsin"], ["Major", "Computer Science"], ["Year", "Senior"], ["Sport", "Cross Country"],
              ["Honors", "2025 All-PAC Second Team · PAC Academic Honor Roll 2023, 2024, 2025"], ["Favorite saint", "St. Michael"]],
      qaHead: "My full answers, as I sent them in",
      qa: [["How does your faith inform how or why you run cross country?", "Cross country isn’t a very glorious sport; it’s far from a spectacle and the athletes look like twigs. Running cross country also means a lot of suffering, both physically and mentally. Our athletes work to overcome their barriers, pushing past what they think they can do and trusting in the training and the guidance of our coach. We have faith in our coach, faith that we are slowly being transformed into something greater than we imagined, regardless of the trials it takes to get there. And in our Catholic faith, no suffering is worthless. So we believe that even if suffering does not show itself on the course, it will be brought to light in heaven. Everything can be given to God in a prayer of purification. And the closer we are to the purity of God the better we can see the needs of others and act to help them. My faith gives me the grace to persevere in times of trial, and the grace to encourage others and live outside of myself, both on and off the course. I race so that it may be said of me \"I have fought the good fight, I have finished the race, I have kept the faith.\" - 2 Timothy 4:7 (NIV)."], ["What does competing for Franciscan University mean to you?", "Running for Franciscan lets me be surrounded by people who, “stir up one another to love and good works, not neglecting to meet together . . .  but encouraging one another” - Hebrews 10:24–25 (NIV). We become who we are surrounded with, and here at Franciscan I am surrounded by holy men and women. I run for my team and my team runs for God. There is no connection greater for a team than the love of Christ. Our team is witness to our campus as well as other campuses, showing that “Gloria Dei vivens homo”, the glory of God is man fully alive."]],
      link: { label: "see it in Franciscan Magazine ↗", href: "https://magazine.franciscan.edu/articles/athletics-overview-autumn-2026-2/#navigatePage2" } }
  ],

  photos: [{ src: "assets/img/portrait.jpg", alt: "Seamus smiling outdoors at dusk" }, "[racing the steeple]", "[Gaming, Austria]", "[XC team photo]"],

  albums: [
    { title: "What Could Be Better", by: "The Happy Fits", label: "#2F7DD3", wear: [0.6, 30, 48], color: "yellow", img: "assets/img/album-happyfits.jpg" },
    { title: "Now, Not Yet", by: "half•alive", label: "#FB8422", wear: [0.3, 200, 50], color: "blue", img: "assets/img/album-halfalive.jpg" },
    { title: "Vampire Weekend", by: "Vampire Weekend", label: "#D59087", wear: [1, 110, 47], color: "pink", img: "assets/img/album-vampire.jpg" },
    { title: "When We Were Friends", by: "The Backseat Lovers", label: "#6B8A4E", wear: [0.65, 300, 49], color: "yellow", img: "assets/img/album-backseat.jpg" },
    { title: "Marvin's Marvelous Mechanical Museum", by: "Tally Hall", label: "#DB1B3C", wear: [0.5, 160, 51], color: "blue", img: "assets/img/album-tally.jpg" },
    { title: "Cleopatra", by: "The Lumineers", label: "#E4DED0", wear: [0.8, 250, 48], color: "pink", img: "assets/img/album-cleopatra.jpg" }
  ],

  books: [
    { title: "Don Quixote", by: "Miguel de Cervantes", short: "Quixote", accent: "#7A9A45", color: "blue", img: "assets/img/book-quixote.jpg" },
    { title: "The Screwtape Letters", by: "C.S. Lewis", short: "Screwtape", accent: "#B8955A", color: "pink", img: "assets/img/book-screwtape.jpg" },
    { title: "The Brothers Karamazov", by: "Fyodor Dostoevsky", short: "Brothers K.", accent: "#C8102E", color: "blue", img: "assets/img/book-karamazov.jpg" },
    { title: "Utopia", by: "Thomas More", short: "Utopia", accent: "#8DAFC0", color: "yellow", img: "assets/img/book-utopia.jpg" },
    { title: "The Consolation of Philosophy", by: "Boethius", short: "Consolation", accent: "#C59360", color: "pink", img: "assets/img/book-consolation.jpg" }
  ],

  scraps: [
    { label: "[meet day]", caption: "[caption]", tint: "blue" },
    { label: "[the Kartause, Gaming]", caption: "[caption]", tint: "pink" },
    { label: "[capstone team]", caption: "[caption]", tint: "yellow" },
    { label: "[help desk]", caption: "[caption]", tint: "blue" },
    { label: "[a sketch or doodle]", caption: "[caption]", tint: "pink" },
    { label: "[home, Milwaukee]", caption: "[caption]", tint: "yellow" }
  ]
};
