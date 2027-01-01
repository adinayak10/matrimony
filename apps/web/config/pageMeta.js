'use strict';
// Per-page <head> data for the meta contract (D3.24): titles and descriptions
// copied verbatim from the templates they replace (except the ones D3.24 lists
// as wrong: account-deletion), keywords, and the page-level JSON-LD blocks
// that are not already emitted elsewhere (head.ejs emits the Organization once,
// partials/breadcrumb.ejs the BreadcrumbList). Nested publisher/author
// Organizations reference the site Organization by @id so each page carries
// exactly one.
//
//   const { pageMeta } = require('../config/pageMeta');
//   res.render('pages/faq', { meta: pageMeta('faq', { canonical: '/faq' }), ... })
//
// head.ejs merges the result over res.locals.metaDefaults (canonical = the
// request path, robots index/follow, og defaults), so a page only states what
// differs. Titles without "BanjaraMatch" get " | BanjaraMatch" appended there.

const PAGES = {
  home: {
    title: "Banjara Matrimony - Free Matrimonial Site | Find Banjara Brides & Grooms",
    brandSuffix: false,
    description: "Banjara Matrimony made free on BanjaraMatch.com. Find Banjara brides & grooms across India. Register free today!",
    keywords: [
      "banjara matrimony",
      "banjara matrimonial",
      "banjara marriage",
      "banjara bride",
      "banjara groom",
      "lambani matrimony",
      "lambadi matrimony",
      "gormati matrimony",
      "sugali matrimony",
      "gor banjara matrimony",
      "banjara shaadi",
      "banjara rishta",
      "free banjara matrimony",
      "banjara match",
      "banjara wedding",
      "banjara matrimony site",
      "banjara matrimony login",
      "banjara matrimony app"
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            "name": "What is Banjara Matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Banjara Matrimony is the process of finding a life partner within the Banjara community (also known as Lambani, Lambadi, Gormati, or Sugali). BanjaraMatch.com is a free matrimony platform for the Banjara community."
            }
          },
          {
            "@type": "Question",
            "name": "Is BanjaraMatch a free Banjara matrimony site?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! BanjaraMatch.com is 100% free for all Banjara community members. Registration, browsing profiles, sending interests, and chatting are completely free — no hidden charges, no subscription fees. Unlike other paid matrimony sites, we believe every Banjara family deserves access to a quality matrimony service at no cost."
            }
          },
          {
            "@type": "Question",
            "name": "How to find Banjara brides and grooms on BanjaraMatch?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Register free on BanjaraMatch.com, complete your profile, and browse Banjara matrimony profiles. Use filters like age, height, gotra, education, and profession to find your ideal Banjara bride or groom."
            }
          },
          {
            "@type": "Question",
            "name": "What is Lambani / Lambadi Matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Lambani (Lambadi) Matrimony is matrimonial matchmaking for the Lambani sub-group of the Banjara community, primarily found in Karnataka, Andhra Pradesh, and Telangana. Lambani families can register and search on BanjaraMatch for free."
            }
          },
          {
            "@type": "Question",
            "name": "Is there a Banjara Matrimony app available?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! The BanjaraMatch Banjara Matrimony App is available for Android with match suggestions, notifications, profile management, and chat. Download it free from our website."
            }
          },
          {
            "@type": "Question",
            "name": "What is Gor Banjara Matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Gor Banjara Matrimony is the matrimonial service specifically for the Gor Banjara sub-community. BanjaraMatch.com serves all Banjara sub-communities including Gor Banjara, Lambani, Gormati, Sugali, and Vanjari matrimony under one free platform."
            }
          }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Matrimonial Service",
        provider: {
          "@id": "https://www.banjaramatch.com/#organization"
        },
        areaServed: {
          "@type": "Country",
          name: "India"
        },
        audience: {
          "@type": "Audience",
          audienceType: "Banjara Community",
          geographicArea: {
            "@type": "Country",
            name: "India"
          }
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          description: "Completely free matrimonial service for Banjara community"
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Matrimony Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Profile Registration",
                description: "Create your free matrimony profile"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Profile Browsing",
                description: "Browse verified Banjara profiles"
              }
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Match Recommendations",
                description: "Get personalized match suggestions"
              }
            }
          ]
        }
      }
    ],
    // Hero image preload, split by viewport in partials/head.ejs (CSS background up to 1250px, slider above).
    hints: [{ hero: "/images/ban-bg.jpg" }]
  },
  about: {
    title: "About BanjaraMatch - Free Banjara Matrimony Platform | Our Mission",
    description: "BanjaraMatch is India's dedicated free Banjara matrimony platform, connecting Banjara, Lambani, Gormati, and Sugali community members for marriage.",
    keywords: [
      "banjara matrimony",
      "banjara marriage",
      "banjara brides",
      "banjara grooms",
      "banjara matrimonial site",
      "trusted matrimony",
      "banjara shaadi",
      "banjara rishta"
    ],
    pageCategory: "about"
  },
  contact: {
    title: "Contact BanjaraMatch - Help & Support",
    description: "Contact BanjaraMatch support team for assistance with your matrimony profile. Get help with registration, profile verification, and partner search queries.",
    keywords: [
      "banjaramatch contact",
      "matrimony support",
      "banjara matrimony help",
      "customer service"
    ],
    pageCategory: "contact",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact BanjaraMatch",
        description: "Get in touch with BanjaraMatch support team",
        url: "https://www.banjaramatch.com/contact"
      }
    ]
  },
  faq: {
    title: "FAQ - Frequently Asked Questions | BanjaraMatch",
    description: "Answers to common questions about BanjaraMatch — gotra matching rules, profile verification, AI matching, safety, and how the platform works.",
    keywords: [
      "banjaramatch faq",
      "banjara matrimony questions",
      "gotra matching rules",
      "banjara matrimony verification",
      "is banjaramatch free",
      "banjara matrimony safety"
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is BanjaraMatch really free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Registration, browsing profiles, sending interests and chatting are all completely free, with no hidden charges or premium paywall."
            }
          },
          {
            "@type": "Question",
            name: "Who can register on BanjaraMatch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BanjaraMatch is built for the Banjara community and its regional identities — Lambadi, Lambani, Gormati, Gor Banjara, Sugali, and Vanjara — across India and abroad. Registration is open to adults 18 and above seeking a marriage partner."
            }
          },
          {
            "@type": "Question",
            name: "What is a Banjara gotra, and why does it matter?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A gotra is a patrilineal clan identifier, inherited from your father. In Banjara tradition, marriage within your own gotra is considered forbidden (gotra exogamy), so confirming gotra compatibility is one of the first steps in any match. See our full Banjara Gotra List for details."
            }
          },
          {
            "@type": "Question",
            name: "Can two people from the same gotra marry?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Same-gotra marriage is not permitted under traditional Banjara custom, since people sharing a gotra are considered to share ancestry. This rule is enforced strongly across most Banjara sub-communities and tanda panchayats."
            }
          },
          {
            "@type": "Question",
            name: "Can I search for matches by gotra and sub-community?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can filter by gotra, along with age, height, marital status, education, profession and income. There is no sub-community filter: Lambadi, Lambani, Gormati, Gor Banjara and Sugali members are all searched together."
            }
          },
          {
            "@type": "Question",
            name: "How are profiles verified on BanjaraMatch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Members can submit a government ID and a selfie from the Verify profile page in their account. An administrator reviews the request and, once it is approved, the profile shows a verified badge. Report tools are also available if you encounter suspicious behavior."
            }
          },
          {
            "@type": "Question",
            name: "How does AI matching work on BanjaraMatch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BanjaraMatch compares each profile with the partner preferences you set, such as age, height, education, profession, income, marital status and lifestyle, and shows a match percentage. Members of your own gotra are left out of your matches."
            }
          },
          {
            "@type": "Question",
            name: "Is my data and privacy safe on BanjaraMatch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. The site uses an encrypted (HTTPS) connection, your phone number and email are hidden unless you choose to show them, and member profiles are only open to logged-in members. See our Privacy Policy and Child Safety Policy for full details."
            }
          },
          {
            "@type": "Question",
            name: "Does BanjaraMatch cover my state or city?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BanjaraMatch covers Banjara communities across Telangana, Andhra Pradesh, Maharashtra, Karnataka, Rajasthan, Gujarat, Madhya Pradesh, Delhi NCR, and other states with a Banjara population. Check our Site Map for the full list of regional pages."
            }
          },
          {
            "@type": "Question",
            name: "What's the difference between Banjara, Lambadi, Lambani, Gormati, and Sugali?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "These are regional names for the same broader nomadic community. Lambadi/Lambada/Sugali is common in Telangana and Andhra Pradesh, Lambani in Karnataka, Gormati mainly in Maharashtra, Vanjara in Gujarat, and Banjara is used widely across Rajasthan and North India. BanjaraMatch serves all of these together."
            }
          },
          {
            "@type": "Question",
            name: "Can I use BanjaraMatch on mobile?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. BanjaraMatch has a free mobile app for Android with the same matching and chat features as the website."
            }
          },
          {
            "@type": "Question",
            name: "Can I make a marriage biodata on BanjaraMatch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. The free Biodata Maker lets you choose from 15 templates, add your photo, family and education details, preview the biodata as you type and download it as a PDF or print it. You can use it without an account; a free account saves your drafts and lets you share a private link."
            }
          },
          {
            "@type": "Question",
            name: "How do I report a fake or suspicious profile?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can report any profile directly from its page. Our team manually reviews reports and takes action, including removal, for profiles that violate our safety or authenticity standards."
            }
          },
          {
            "@type": "Question",
            name: "Can I delete my account and data?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can request full account and data deletion at any time. See our Account & Data Deletion page for the process."
            }
          }
        ]
      }
    ]
  },
  features: {
    title: "BanjaraMatch Features – Free Banjara Matrimony Platform",
    description: "See what you get free on BanjaraMatch: gotra-aware search, match percentage, ID-checked badges, real-time chat, privacy controls and an Android app.",
    keywords: [
      "banjara matrimony features",
      "free banjara matrimony",
      "ai matrimony",
      "banjara match ai",
      "free matrimony website",
      "banjara matrimony app features",
      "lambani matrimony",
      "smart matching banjara"
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "BanjaraMatch – Banjara Matrimony Platform",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web, Android",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR"
        },
        description: "Free Banjara matrimony platform and Android app with gotra-aware search, match percentage, optional ID verification, real-time chat and privacy controls.",
        featureList: "Match Percentage, Optional ID Verification, Real-Time Chat, Gotra and Preference Filters, Daily Matches, Privacy Controls, Nearby Search (Android app), Push Notifications, Android App",
        author: {
          "@id": "https://www.banjaramatch.com/#organization"
        }
      }
    ]
  },
  betaTester: {
    title: "Join BanjaraMatch Beta Testing - Get Advanced Features First",
    description: "Be among the first to access AI-powered matching, advanced filters, and profile verification. Join our beta program for lifetime early access.",
    keywords: [
      "BanjaraMatch beta tester",
      "AI matrimony app",
      "advanced matching",
      "beta testing program",
      "early access features"
    ],
    pageCategory: "beta-tester"
  },
  childSafety: {
    title: "Child Safety Policy & Standards | BanjaraMatch - CSAE/CSAM Prevention",
    description: "BanjaraMatch Child Safety Policy and Standards. Learn about our comprehensive measures against Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM). We prioritize child protection and safety.",
    keywords: [
      "child safety policy",
      "CSAE prevention",
      "CSAM prevention",
      "child protection",
      "safety standards",
      "reporting child abuse"
    ]
  },
  communityFeedback: {
    title: "Community Feedback & Feature Suggestions | BanjaraMatch - Your Voice Matters",
    description: "Share your ideas to improve BanjaraMatch. Help shape the future of Banjara matchmaking with your feedback, feature requests, and concerns.",
    keywords: [
      "banjara matrimony feedback",
      "banjara match suggestions",
      "matrimony feature requests",
      "banjara community input",
      "improve matrimony platform",
      "banjara matchmaking ideas",
      "community feedback matrimony",
      "suggest matrimony features",
      "banjara matrimonial improvements",
      "user suggestions banjara match",
      "transparent matrimony platform",
      "community driven matrimony",
      "banjara marriage portal feedback",
      "help improve banjara match",
      "matrimony platform concerns",
      "banjara community voice",
      "feature drop suggestions",
      "matrimony transparency",
      "banjara tech matrimony",
      "future of banjara matchmaking",
      "feedback",
      "suggestions",
      "community input",
      "feature request",
      "banjara feedback",
      "matrimony ideas",
      "user voice",
      "transparency",
      "community first",
      "improvement ideas"
    ],
    pageCategory: "community-feedback",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Community Feedback & Feature Suggestions",
        description: "Share your ideas and suggestions to improve BanjaraMatch matrimony platform for the Banjara community",
        url: "https://www.banjaramatch.com/community-feedback",
        mainEntity: {
          "@id": "https://www.banjaramatch.com/#organization"
        }
      }
    ]
  },
  sitemap: {
    title: "Site Map | BanjaraMatch – Free Banjara Matrimony",
    description: "Complete sitemap of BanjaraMatch.com - Browse all pages including profiles, blogs, regional matrimony services, and resources."
  },
  login: {
    title: "Banjara Matrimony | Find Your Perfect Life Partner - Banjaramatch.com",
    description: "Sign in to BanjaraMatch.com, the free Banjara matrimony site, to browse Banjara profiles for marriage.",
    keywords: [
      "Banjara Matrimony",
      "BanjaraMatch",
      "Banjara Marriage",
      "Banjara Brides",
      "Banjara Grooms",
      "Banjara Matrimonial",
      "Find Banjara Partner",
      "Trusted Banjara Marriage Website"
    ],
    pageCategory: "login",
    robots: "noindex, follow",
    scripts: [
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"
    ]
  },
  register: {
    title: "Register Free on BanjaraMatch | Banjara Matrimony Website",
    description: "Create your free Banjara matrimony profile on BanjaraMatch.com. Add your gotra, family and education details, and start looking for a Banjara bride or groom.",
    keywords: [
      "Banjara Matrimony",
      "BanjaraMatch",
      "Banjara marriage",
      "Banjara brides",
      "Banjara grooms",
      "matrimony site for Banjara",
      "register for marriage",
      "free Banjara matrimonial"
    ],
    pageCategory: "register",
    scripts: [
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"
    ]
  },
  forgotPassword: {
    title: "Forgot Password - Banjara Matrimony | BanjaraMatch.com",
    description: "Reset your BanjaraMatch password. Enter your email to receive password reset instructions.",
    keywords: [
      "Banjara Matrimony",
      "BanjaraMatch",
      "Forgot Password",
      "Reset Password"
    ],
    pageCategory: "forgot-password",
    robots: "noindex, follow",
    scripts: [
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"
    ]
  },
  resetPassword: {
    title: "Reset Password - Banjara Matrimony | BanjaraMatch.com",
    description: "Set a new password for your BanjaraMatch account.",
    keywords: [
      "Banjara Matrimony",
      "BanjaraMatch",
      "Reset Password"
    ],
    pageCategory: "reset-password",
    robots: "noindex, follow",
    noAnalytics: true
  },
  thankYou: {
    title: "Thank You - Registration Successful | BanjaraMatch",
    description: "Thank you for registering with BanjaraMatch. Your journey to find your perfect match starts now!",
    pageCategory: "conversion",
    robots: "noindex, nofollow"
  },
  terms: {
    title: "Terms & Conditions - BanjaraMatch | Free Banjara Matrimony",
    description: "Terms and Conditions for BanjaraMatch, the free Banjara matrimony platform"
  },
  privacy: {
    title: "Privacy Policy - BanjaraMatch | Free Banjara Matrimony",
    description: "Privacy Policy for BanjaraMatch - Learn how we protect your data"
  },
  app: {
    title: "Banjara Matrimony App - Find Lambadi Brides & Grooms | Free Download",
    brandSuffix: false,
    description: "Download free Banjara matrimony app to find verified Lambadi & Lambani brides and grooms. Gotra-aware matches and instant chat. Available for Android.",
    keywords: [
      "banjara matrimony",
      "banjara matrimony app",
      "lambadi matrimony",
      "lambani matrimony",
      "banjara bride",
      "banjara groom",
      "lambadi bride",
      "lambani groom",
      "banjara marriage",
      "banjara shaadi",
      "free banjara matrimony",
      "banjara match",
      "lambadi marriage app",
      "lambani shaadi app",
      "banjara community matrimony",
      "sugali matrimony",
      "gormati matrimony",
      "banjara rishta",
      "banjara wedding",
      "banjara matrimonial site",
      "lambadi matrimonial",
      "banjara groom search",
      "banjara bride search",
      "banjara matchmaking",
      "lambani matchmaking"
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "BanjaraMatch - Banjara Matrimony App",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Android",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR"
        },
        description: "Free Banjara matrimony app to find verified Lambadi and Lambani brides and grooms for marriage, with gotra-aware matches and instant chat.",
        author: {
          "@id": "https://www.banjaramatch.com/#organization"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is AI-powered matchmaking in BanjaraMatch app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BanjaraMatch compares each profile with the partner preferences you set and shows a match percentage. It looks at age, height, community, education, profession, income, marital status, diet, smoking, drinking and manglik status. Members of your own gotra are left out of your matches."
            }
          },
          {
            "@type": "Question",
            name: "Is the BanjaraMatch AI app free to download and use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. The app is free to download and use. Creating a profile, browsing, sending interests, chatting and using search filters cost nothing, and there is no premium plan."
            }
          },
          {
            "@type": "Question",
            name: "Which phones support the BanjaraMatch AI matrimony app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The BanjaraMatch app works on phones running Android 7.0 or higher."
            }
          },
          {
            "@type": "Question",
            name: "How does the AI match profiles in the Banjara matrimony app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The match percentage compares a profile with the preferences you have filled in: age, height, community, education, profession, income, marital status, diet, smoking, drinking and manglik status. If you have not set any preferences, no percentage is shown. Horoscope details can be compared separately and do not change the percentage."
            }
          },
          {
            "@type": "Question",
            name: "Can I chat with matches in the BanjaraMatch app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Once an interest is accepted, you can chat inside the app without sharing your phone number. You can block or report a member at any time."
            }
          }
        ]
      }
    ]
  },
  lambadi: {
    title: "Lambadi Matrimony | Find Lambadi Brides & Grooms — BanjaraMatch",
    description: "Free Lambadi matrimony on BanjaraMatch. Find Lambadi brides and grooms from Telangana, Andhra Pradesh, Karnataka and across India.",
    keywords: [
      "Lambadi matrimony",
      "Lambadi brides",
      "Lambadi grooms",
      "Lambada matrimony",
      "Sugali matrimony",
      "Banjara Lambadi marriage",
      "Lambadi shaadi",
      "free Lambadi matrimony",
      "Lambadi community marriage",
      "Lambadi rishta"
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            "name": "What is Lambadi matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Lambadi matrimony refers to the matchmaking and marriage process within the Lambadi community — also known as Lambada, Sugali, or Banjara in different states. BanjaraMatch is a free matrimony platform for this community, for families in Telangana, Andhra Pradesh, Karnataka, Maharashtra, and all of India."
            }
          },
          {
            "@type": "Question",
            "name": "Is BanjaraMatch free for Lambadi matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes — 100% free. No registration fee, no messaging charges, no subscription required. You can browse Lambadi profiles, send interests, and connect with matches completely free on BanjaraMatch."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between Lambadi, Lambada, Banjara, and Sugali?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Lambadi, Lambada, Sugali, Banjara, Lambani, and Gormati are different regional names for the same community. In Telangana and Andhra Pradesh, they are called Lambadi or Lambada. In Karnataka, Lambani is used. In Maharashtra, Gormati is common. In Rajasthan and North India, Banjara is the dominant term. BanjaraMatch serves all these communities on one platform."
            }
          },
          {
            "@type": "Question",
            "name": "How does gotra work in Lambadi marriage matching?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In Lambadi tradition, marriage within the same gotra (clan) is strictly prohibited. BanjaraMatch includes gotra in all profiles and matching filters so you only see gotra-compatible matches. View the complete Banjara gotra list and marriage rules here."
            }
          },
          {
            "@type": "Question",
            "name": "Can parents use BanjaraMatch to find a Lambadi match for their child?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. A parent can help create and manage the profile with the son's or daughter's consent. The gotra filter and the verified badge help families shortlist matches."
            }
          }
        ]
      }
    ]
  },
  gormati: {
    title: "Gormati Matrimony | Find Gormati Brides & Grooms — BanjaraMatch",
    description: "Free Gormati matrimony on BanjaraMatch. Find Gormati brides and grooms from Maharashtra, Karnataka and across India.",
    keywords: [
      "Gormati matrimony",
      "Gormati brides",
      "Gormati grooms",
      "Gormati marriage",
      "Banjara Gormati matrimony",
      "Gormati shaadi",
      "free Gormati matrimony",
      "Lambani matrimony",
      "Gormati rishta",
      "Gormati Banjara marriage Maharashtra"
    ],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            "name": "What is Gormati matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Gormati matrimony refers to matchmaking and marriage within the Gormati community — the regional name for the Banjara/Lambani community in Maharashtra and Karnataka. BanjaraMatch is a free matrimony platform for this community, open to Gormati brides and grooms across India."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between Gormati and Banjara?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Gormati is the name used by the Banjara community primarily in Maharashtra. In Karnataka the same community calls itself Lambani. In Telangana/AP they are Lambadi/Sugali. In North India they are Banjara. All these are regional names for the same tribal community — and BanjaraMatch serves all of them on one platform."
            }
          },
          {
            "@type": "Question",
            "name": "Can families from Nanded, Nagpur or Aurangabad use BanjaraMatch?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Registration is free and open to Gormati/Banjara families anywhere in India, including Nanded, Nagpur, Aurangabad, Nashik, Pune and Solapur in Maharashtra, and Belgaum, Bidar, Raichur and Dharwad in Karnataka. The number of profiles from each city varies."
            }
          },
          {
            "@type": "Question",
            "name": "How are gotra rules handled in Gormati matrimony?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In Gormati/Banjara tradition, marriage within the same gotra is strictly prohibited. BanjaraMatch asks for gotra on every new profile and uses it in matching. See our complete Banjara gotra list and marriage rules."
            }
          }
        ]
      }
    ]
  },
  history: {
    title: "Banjara Community History — Origin, Culture & Heritage of Banjara People | BanjaraMatch",
    description: "Complete history of the Banjara community — origins, trade routes, the Tanda system, Sant Sevalal Maharaj, culture, and official category by state.",
    keywords: [
      "Banjara community history",
      "Banjara origin",
      "Banjara caste history",
      "Lambadi history",
      "Gormati history",
      "Banjara people India",
      "Banjara tribe origin",
      "Banjara Rajput",
      "Gor Banjara history",
      "Banjara nomadic traders",
      "Banjara culture",
      "Banjara language",
      "Gor Boli",
      "Banjara heritage",
      "who are Banjara",
      "Banjara community India",
      "Lambani history Karnataka",
      "Banjara gotra history"
    ],
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Banjara Community History — Origin, Culture and Heritage of the Banjara People",
        description: "A comprehensive history of the Banjara community covering origins, trading caravans, Sant Sevalal Maharaj, the Tanda social system, culture, language (Gor Boli), state-wise spread, and famous personalities.",
        url: "https://www.banjaramatch.com/banjara-community-history",
        inLanguage: "en-IN",
        author: {
          "@id": "https://www.banjaramatch.com/#organization"
        },
        publisher: {
          "@id": "https://www.banjaramatch.com/#organization"
        },
        datePublished: "2026-06-17",
        dateModified: "2027-01-02",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": "https://www.banjaramatch.com/banjara-community-history"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            "name": "Who are the Banjara people?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Banjara are a community of India with a history of travelling trade. They are known as Lambadi in Telangana and Andhra Pradesh, Lambani in Karnataka, Gormati in Maharashtra, and Sugali in parts of Andhra Pradesh. In earlier centuries they carried grain, salt, and cattle across the subcontinent in bullock caravans called tandas."
            }
          },
          {
            "@type": "Question",
            "name": "What is the origin of the Banjara community?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Many Banjara families trace their ancestry to Rajput clans of Rajasthan, and clan names such as Rathod, Chavan, Pawar, and Jadhav are shared with other communities. Historians do not agree on a single origin. Irfan Habib has argued that the groups known as Banjara may have come from different backgrounds."
            }
          },
          {
            "@type": "Question",
            "name": "What language do Banjara people speak?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Banjara families speak Gor Boli, also called Lambadi, Lamani, or Banjari. It is a western Indo-Aryan language close to the Rajasthani group and has no script of its own. The 2011 Census recorded about 48.6 lakh speakers."
            }
          },
          {
            "@type": "Question",
            "name": "What is a Tanda in Banjara culture?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A Tanda is the traditional settlement unit of the Banjara community — originally a mobile caravan, today a permanent settlement of Banjara families. Every Tanda has a Tanda Nayak (leader) and a Tanda Panchayat (council of elders) that governs community affairs including marriage compatibility, disputes, and ceremonies."
            }
          },
          {
            "@type": "Question",
            "name": "What is the Banjara community's population in India?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There is no official all-India count of the Banjara community. The 2011 Census counted 24,07,637 people in undivided Andhra Pradesh, of whom about 20.4 lakh lived in the districts that became Telangana, and 12,67,036 in Karnataka. States that list the community as OBC or Vimukta Jati, such as Maharashtra, Rajasthan, and Madhya Pradesh, have no caste-wise Census figure."
            }
          },
          {
            "@type": "Question",
            "name": "Is Banjara ST, SC or OBC?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It depends on the state. Banjara is listed as Scheduled Tribe in Telangana, Andhra Pradesh, Odisha, Jharkhand, and Bihar. It is Scheduled Caste in Karnataka, Delhi, and Himachal Pradesh. It is Vimukta Jati (VJ/DNT) in Maharashtra and OBC in Rajasthan and Madhya Pradesh. Lists can change, so check your state's current list."
            }
          },
          {
            "@type": "Question",
            "name": "Are Banjara people Hindu?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most Banjara families follow Hindu traditions. They revere Sant Sevalal Maharaj as their guru and worship Goddess Jagadamba, along with other deities such as Balaji. Guru Nanak is also held in great respect."
            }
          },
          {
            "@type": "Question",
            "name": "What does Banjara mean?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The word is usually linked to the Sanskrit \"vanij\" or \"vanik\", meaning trader. Another view derives it from \"vana chara\", one who moves in the forest. Within the community, many people call themselves Gor."
            }
          }
        ]
      }
    ]
  },
  gotraList: {
    description: "Complete Banjara gotra list grouped by clan across Telangana, Maharashtra, Karnataka, Rajasthan & more, with marriage rules for Lambadi, Gormati, Lambani.",
    keywords: [
      "Banjara gotra list",
      "Lambadi gotra list",
      "Gormati gotra",
      "Banjara clan list",
      "Banjara gotra marriage rules",
      "Banjara gotras Telangana",
      "Banjara gotra Maharashtra",
      "Banjara gotra Karnataka",
      "Gor Banjara gotra",
      "Banjara clan names",
      "all Banjara gotras",
      "gotra exogamy Banjara",
      "Lambani gotra list",
      "Sugali gotra"
    ],
    ogType: "article",
    brandSuffix: false,
    jsonLdTemplate: true
  },
  accountDeletion: {
    title: "Account & Data Deletion Request | BanjaraMatch",
    description: "How to request deletion of your BanjaraMatch account and personal data, what gets removed, and how long the request takes.",
    canonical: "/account-deletion"
  },
  notFound: {
    title: "404 - Page Not Found | BanjaraMatch",
    description: "The page you are looking for could not be found. Return to BanjaraMatch homepage to find your perfect Banjara match.",
    robots: "noindex, nofollow"
  },
  adminEmailRegister: {
    title: "Admin Register - Banjara Match",
    description: "",
    robots: "noindex, follow",
    pageCategory: "register",
    scripts: [
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"
    ]
  },
  onboarding: {
    title: "Complete Your Profile - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  dashboard: {
    title: "Dashboard - Banjara Match",
    description: "",
    robots: "noindex, nofollow",
    pageCategory: "dashboard",
    scripts: [
      "js/Chart.js"
    ],
    // Loaded before the site stylesheet, which overrides them (the page used to re-link /css/style.css after them).
    stylesBefore: [
      "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css",
      "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css"
    ]
  },
  updateProfile: {
    title: "Edit Profile - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  userInterests: {
    title: "Interests - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  userChat: {
    title: "Chat - Banjara Match",
    description: "",
    robots: "noindex, nofollow",
    scripts: [
      "https://cdn.socket.io/4.5.4/socket.io.min.js",
      "https://download.agora.io/sdk/release/AgoraRTC_N-4.20.0.js"
    ]
  },
  userSetting: {
    title: "Privacy Settings - Banjara Match",
    description: "",
    robots: "noindex, nofollow",
    scripts: [
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"
    ]
  },
  shortlisted: {
    title: "My Shortlist - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  blockedUsers: {
    title: "Blocked Users - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  notifications: {
    title: "Notifications - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  profileVisitors: {
    title: "Profile Visitors - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  allProfiles: {
    title: "Browse Profiles - BanjaraMatch | Find Your Perfect Match",
    description: "",
    robots: "noindex, nofollow",
    pageCategory: "profiles"
  },
  profile: {
    title: "Profile - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  successStories: {
    title: "Banjara Matrimony Success Stories",
    description: "Real couples who met on BanjaraMatch share their stories. Read Banjara, Lambadi and Gormati matrimony success stories, or share your own.",
    keywords: [
      "banjara matrimony success stories",
      "banjara marriage stories",
      "lambadi matrimony success",
      "banjaramatch couples"
    ],
    pageCategory: "success_stories"
  },
  shareSuccessStory: {
    title: "Share Your Success Story - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  verifyProfile: {
    title: "Verify Your Profile - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  dailyMatches: {
    title: "Daily Matches - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  savedSearches: {
    title: "Saved Searches - Banjara Match",
    description: "",
    robots: "noindex, nofollow"
  },
  // Marriage Biodata Maker (routes/biodata.js, docs/plans/02-biodata-maker.md).
  // FAQPage is appended by the routes only when FAQs are on the page.
  biodataMaker: {
    title: "Free Marriage Biodata Maker – Templates & PDF",
    description: "Make a marriage biodata online for free: 15 templates, photo and family details, live preview, Hindi or English labels and a print-ready PDF download.",
    keywords: [
      "marriage biodata maker",
      "biodata maker for marriage",
      "free marriage biodata",
      "marriage biodata format",
      "biodata for marriage pdf",
      "marriage biodata template",
      "hindi marriage biodata",
      "banjara marriage biodata",
      "online biodata maker"
    ],
    canonical: "/biodata-maker",
    ogImage: "/images/biodata/og-biodata-maker.jpg",
    ogImageAlt: "Marriage biodata templates from the BanjaraMatch Biodata Maker",
    pageCategory: "biodata",
    styles: ["css/biodata-pages.css"],
    scripts: ["js/biodata-pages.js"],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "BanjaraMatch Marriage Biodata Maker",
        url: "https://www.banjaramatch.com/biodata-maker",
        description: "Free online marriage biodata maker with 15 templates, live preview, photo and family details, Hindi and English labels, and PDF download.",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript",
        inLanguage: ["en-IN", "hi-IN"],
        isAccessibleForFree: true,
        image: "https://www.banjaramatch.com/images/biodata/og-biodata-maker.jpg",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR"
        },
        featureList: [
          "15 marriage biodata templates",
          "Live preview while you type",
          "Photo upload with cropping",
          "Family, education, profession and partner preference sections",
          "Show, hide, rename and reorder sections",
          "English, Hindi or bilingual labels",
          "PDF download and print",
          "Works on mobile phones",
          "Saved drafts with a free account",
          "Private share links"
        ],
        provider: { "@id": "https://www.banjaramatch.com/#organization" }
      }
    ]
  },
  biodataTemplates: {
    title: "Free Marriage Biodata Templates & Formats",
    description: "Browse free marriage biodata templates: traditional, modern, minimal, photo-focused and community designs. Pick one, add your details and download a PDF.",
    keywords: [
      "marriage biodata templates",
      "biodata format for marriage",
      "free biodata templates",
      "hindu marriage biodata template",
      "muslim marriage biodata template",
      "simple biodata for marriage"
    ],
    canonical: "/biodata-maker/templates",
    ogImage: "/images/biodata/og-biodata-maker.jpg",
    pageCategory: "biodata",
    styles: ["css/biodata-pages.css"],
    scripts: ["js/biodata-pages.js"]
  },
  biodataBuilder: {
    title: "Create Your Marriage Biodata – Free Builder",
    description: "Fill in your details, choose a template and download your marriage biodata as a PDF. Free, with live preview.",
    robots: "noindex, follow",
    canonical: "/biodata-maker/create",
    ogImage: "/images/biodata/og-biodata-maker.jpg",
    pageCategory: "biodata_builder",
    styles: ["css/biodata-builder.css"],
    scripts: ["js/biodata-kit.js", "js/biodata-cropper.js", "js/biodata-builder.js"]
  },
  biodataMy: {
    title: "My Biodatas - Banjara Match",
    description: "",
    robots: "noindex, nofollow",
    canonical: "/biodata-maker/my",
    pageCategory: "biodata",
    styles: ["css/biodata-pages.css"],
    scripts: ["js/biodata-pages.js"]
  },
  biodataShared: {
    title: "Shared Marriage Biodata",
    description: "",
    robots: "noindex, nofollow",
    // The share token is in the URL: keep it out of analytics.
    noAnalytics: true,
    ogImage: "/images/biodata/og-biodata-maker.jpg",
    pageCategory: "biodata",
    styles: ["css/biodata-pages.css"],
    scripts: ["js/biodata-pages.js"]
  },
  biodataGuide: {
    title: "Marriage Biodata Guide",
    brandSuffix: false,
    description: "",
    ogType: "article",
    ogImage: "/images/biodata/og-biodata-maker.jpg",
    pageCategory: "biodata_guide",
    styles: ["css/biodata-pages.css"]
  }
};

function pageMeta(key, overrides) {
  const base = PAGES[key];
  if (!base) throw new Error('pageMeta: unknown page "' + key + '"');
  const out = Object.assign({}, base, overrides || {});
  if (base.jsonLd && overrides && overrides.jsonLd) out.jsonLd = [...base.jsonLd, ...overrides.jsonLd];
  return out;
}

module.exports = { PAGES, pageMeta };
