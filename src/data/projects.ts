export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  images: string[];
  video: string;
  category: string;
  tags: string[];
  github: string;
  demo: string;
  playStoreLink?: string;
  appStoreLink?: string;
  stats: {
    downloads: string;
    rating: number;
    users: string;
    reviews: string;
  };
  timeline: {
    duration: string;
    team: string;
    role: string;
    client: string;
  };
  features: Array<{
    title: string;
    description: string;
  }>;
  challenges: Array<{
    title: string;
    description: string;
  }>;
  techDetails: {
    frontend: string[];
    backend: string[];
    apis: string[];
    tools: string[];
  };
  results: string[];
}

export const projects: Record<string, Project> = {
  "1": {
  id: "1",
  title: "Hotel Ukraina – Guest & Loyalty App",
  subtitle: "Enhancing guest experiences at Hotel Ukraina, Cherkasy",
  description: "Hotel Ukraina app allows guests to book rooms, access loyalty points, receive exclusive offers, and explore hotel services seamlessly. Designed to improve guest satisfaction, it provides a user-friendly interface with secure bookings and real-time updates.",
  image: "/project2/hotelukraina1.jpeg",
  images: [
    "/project1/pic1.1.jpeg",
    "/project1/pic1.2.jpeg",
    "/project1/pic1.3.jpeg",
  ],
  video: "/projectvideo/hotelukraina.mp4",
  category: "Hospitality / Mobile App",
  tags: ["Native iOS", "Native Android", "Booking Integration", "Loyalty System", "Push Notifications", "Multilingual Support", "Hotel Services"],
  github: "",
  demo: "",
  playStoreLink: "https://play.google.com/store/apps/details?id=com.loyaltyplant.partner.hotelukraina",
  appStoreLink: "https://apps.apple.com/us/app/hotel-ukraina/id1486806227",
  stats: {
    downloads: "1K+",
    rating: 5.0,
    users: "1K+",
    reviews: "1+"
  },
  timeline: {
    duration: "Ongoing maintenance",
    team: "Small in-house / agency",
    role: "Mobile Developer & UI/UX Designer",
    client: "Hotel Ukraina, Cherkasy"
  },
  features: [
    {
      title: "Room Booking",
      description: "Guests can search, view availability, and book rooms directly through the app with real-time confirmation."
    },
    {
      title: "Loyalty Points System",
      description: "Users earn points for stays and services, which can be redeemed for discounts, gifts, or special offers."
    },
    {
      title: "Push Notifications & Offers",
      description: "Receive updates about hotel promotions, events, and personalized offers during stays."
    },
    {
      title: "Hotel Services Access",
      description: "Order room service, schedule spa appointments, or explore hotel amenities directly from the app."
    },
    {
      title: "Multilingual Interface",
      description: "Supports Ukrainian, Russian, and English to cater to a diverse guest base."
    },
    {
      title: "Secure Payment Integration",
      description: "Bookings and services can be paid securely within the app, with support for multiple payment methods."
    }
  ],
  challenges: [
    {
      title: "Integrating Booking System",
      description: "Connected the app to the hotel's existing reservation system while ensuring real-time updates and availability."
    },
    {
      title: "Loyalty Program Automation",
      description: "Developed an automated points system with tracking, redemption, and personalized reward notifications."
    },
    {
      title: "Multilingual UX Design",
      description: "Created intuitive navigation and interface that works seamlessly across three languages, including proper text alignment and formatting."
    },
    {
      title: "Secure Transactions",
      description: "Ensured PCI compliance and secure handling of guest payment data for a seamless checkout experience."
    },
    {
      title: "Scalable for Future Services",
      description: "Designed app architecture to easily add new hotel services, special packages, and features in future updates."
    }
  ],
  techDetails: {
    frontend: ["Swift (iOS)", "Kotlin (Android)", "Custom Animations", "Responsive UI"],
    backend: ["Node.js", "Express", "MongoDB", "REST APIs"],
    apis: ["Payment Gateway APIs", "Push Notifications API", "Hotel Reservation API"],
    tools: ["Xcode", "Android Studio", "Figma", "Postman", "GitHub"]
  },
  results: [
    "1K+ downloads across iOS and Android",
    "5.0 average rating from initial users",
    "Improved guest engagement and loyalty program adoption",
    "Streamlined hotel service requests and bookings",
    "Provided a scalable platform for adding future hotel features"
  ]
}
,
    "2": {
  "id": "2",
  "title": "Kyiv Travel Guide App",
  "subtitle": "Your smart companion for exploring Ukraine's capital",
  "description": "Kyiv Travel Guide is a mobile app designed to help travelers explore Kyiv effortlessly. The app provides offline maps, detailed tourist attractions, restaurants and bars, metro guidance, weather updates, AR features, and currency conversion. It combines cultural insights with modern navigation technology to ensure a seamless and immersive travel experience.",
  "image": "/project3/pic1.png",
  "images": [
    "/project2/pic1.1.jpeg",
    "/project2/pic1.2.jpeg",
    "/project2/pic1.3.jpeg",
  ],
  "video": "",
  "category": "Travel & Tourism",
  "tags": ["Offline Maps", "AR Features", "Tourist Guide", "Metro Guide", "Currency Converter", "Weather Updates", "Restaurants & Bars"],
  "github": "",
  "demo": "",
  "playStoreLink": "https://play.google.com/store/apps/details?id=com.discoverukraine.travel.kyiv&hl=en_US",
  "appStoreLink": "",
  "stats": {
    "downloads": "10K+",
    "rating": 4.2,
    "users": "8K+",
    "reviews": "120+"
  },
  "timeline": {
    "duration": "6 months",
    "team": "3 developers",
    "role": "Mobile Developer",
    "client": "TravelTech Ukraine"
  },
  "features": [
    {
      "title": "Offline Maps",
      "description": "Explore Kyiv without internet using interactive offline maps for navigation and location discovery."
    },
    {
      "title": "Augmented Reality (AR) Landmarks",
      "description": "Scan landmarks and monuments with AR mode to learn historical and cultural facts in real time."
    },
    {
      "title": "Curated Tourist Attractions",
      "description": "Get detailed guides on must-visit spots, museums, churches, parks, and hidden gems throughout Kyiv."
    },
    {
      "title": "Restaurants & Bars Recommendations",
      "description": "Discover local dining options with reviews, opening hours, and directions."
    },
    {
      "title": "Metro & Public Transport Guide",
      "description": "Easily navigate Kyiv’s metro system with offline maps, route planning, and station info."
    },
    {
      "title": "Weather & Currency Updates",
      "description": "Stay informed with real-time weather forecasts and currency conversion for convenient travel planning."
    }
  ],
  "challenges": [
  ],
  "techDetails": {
    "frontend": ["Android SDK", "Kotlin", "Jetpack Compose"],
    "backend": ["Firebase Realtime Database", "REST APIs"],
    "apis": ["OpenStreetMap API", "Weather API", "Currency Conversion API"],
    "tools": ["Android Studio", "Figma", "Postman", "Google Analytics"]
  },
  "results": [
    "10K+ downloads within 6 months",
    "4.2/5 average rating with 120+ reviews",
    "Offline maps and AR features highly rated by travelers",
    "Improved user engagement with curated attraction lists",
    "Recognized as a helpful travel companion for Kyiv visitors"
  ]
}
,
  "3": {
  "id": "4",
  "title": "Car Plates ‑ Ukraine",
  "subtitle": "Quick vehicle info lookup using Ukrainian license plates",
  "description": "Car Plates ‑ Ukraine is a mobile app that allows users to search and retrieve detailed information about vehicles registered in Ukraine. Users can check registration details, car make and model, insurance status, theft checks, and owner category. It leverages public datasets provided by the Ukrainian government, making vehicle verification and inspection easy for individuals and businesses.",
  "image": "/project4/pic1.png",
  "images": [
    "/project3/pic1.1.jpeg",
    "/project3/pic1.2.jpeg",
    "/project3/pic1.3.jpeg"
  ],
  "video": "",
  "category": "Automotive",
  "tags": ["Vehicle Lookup", "Registration Info", "Insurance Check", "Theft Check", "Public Data API", "iOS App"],
  "github": "",
  "demo": "",
  "playStoreLink": "",
  "appStoreLink": "https://apps.apple.com/hr/app/car-plates-ukraine/id1469357619",
  "stats": {
    "downloads": "50K+",
    "rating": 4.4,
    "users": "35K+",
    "reviews": "200+"
  },
  "timeline": {
    "duration": "8 months",
    "team": "2 developers",
    "role": "iOS Developer",
    "client": "Kostiantyn Kucher"
  },
  "features": [
    {
      "title": "Vehicle Registration Lookup",
      "description": "Search Ukrainian license plates to get detailed car information, including make, model, year, and VIN."
    },
    {
      "title": "Insurance & Theft Checks",
      "description": "Verify insurance coverage and check whether a vehicle has been reported stolen using government datasets."
    },
    {
      "title": "Owner Category Information",
      "description": "See the type of ownership, such as private, commercial, or government-registered vehicles."
    },
    {
      "title": "Public Data Integration",
      "description": "Uses official Ukrainian public data (Open Data Portal) to provide accurate and up-to-date vehicle information."
    },
    {
      "title": "User-Friendly Interface",
      "description": "Simple and intuitive design for quick searches and easy reading of vehicle details."
    }
  ],
  "challenges": [ ],
  "techDetails": {
    "frontend": ["Swift", "UIKit"],
    "backend": ["REST APIs", "Data Parsing"],
    "apis": ["Ukrainian Open Data Vehicle API"],
    "tools": ["Xcode", "Figma", "Postman"]
  },
  "results": [
    "50K+ downloads on iOS",
    "4.4/5 average rating with 200+ reviews",
    "Simplified vehicle verification for Ukrainian users",
    "Integrated government datasets for reliable info",
    "Positive user feedback for usability and speed"
  ]
}
,
  "4": {
  "id": "4",
  "title": "FitOlympia Pro – Gym Workouts",
  "subtitle": "Comprehensive fitness coaching for home and gym",
  "description": "FitOlympia Pro is a dedicated Android fitness app that offers personalized workout routines, progress tracking, and goal-based training plans. Designed for all fitness levels, it adapts to user goals like muscle building, fat loss, or endurance improvement while motivating consistency and healthy habits.",
  "image": "/project5/pic1.jpeg",
  "images": [
    "/project4/pic1.1.jpeg",
    "/project4/pic1.2.jpeg",
    "/project4/pic1.3.jpeg"
  ],
  "video": "",
  "category": "Fitness",
  "tags": ["Android", "Kotlin", "Workout Plans", "Exercise Tracking", "Material Design", "Subscription"],
  "github": "https://github.com/example/fitolympia-pro",
  "demo": "https://fitolympia-app.com",
  "playStoreLink": "https://play.google.com/store/apps/details?id=com.techbull.fitolympia.paid&hl=en_US",
  "appStoreLink": "",
  "stats": {
    "downloads": "100K+",
    "rating": 4.6,
    "users": "100K+",
    "reviews": "1.5K"
  },
  "timeline": {
    "duration": "6 months",
    "team": "3 developers",
    "role": "Mobile Developer",
    "client": "FitOlympia Digital"
  },
  "features": [
    {
      "title": "Tailored Workout Plans",
      "description": "Customized routines for muscle gain, fat loss, or endurance based on user goals and fitness level."
    },
    {
      "title": "Exercise Tracking",
      "description": "Monitor sets, reps, and weights with built-in logging and progress visualization."
    },
    {
      "title": "Home & Gym Workouts",
      "description": "Provides workouts for both equipment-based gym sessions and bodyweight home exercises."
    },
    {
      "title": "Goal-Based Challenges",
      "description": "Set fitness goals and track completion with motivational reminders and challenges."
    },
    {
      "title": "Progress Reports",
      "description": "Visualize improvement over time with charts and weekly summaries."
    },
    {
      "title": "Offline Mode",
      "description": "Download workouts and access them without an internet connection."
    }
  ],
  "challenges": [],
  "techDetails": {
    "frontend": ["Kotlin", "Jetpack Compose", "Material Design", "Room Database"],
    "backend": ["Firebase", "Cloud Firestore", "Firebase Auth"],
    "apis": ["Google Fit API", "Push Notifications"],
    "tools": ["Android Studio", "Figma", "Postman", "Git"]
  },
  "results": [
    "100K+ downloads in under 1 year",
    "4.6/5 average rating with 1.5K reviews",
    "Multiple workout plans for various goals launched",
    "High user retention due to goal tracking and progress features",
    "Popular among home and gym users alike"
  ]
}
,
  "5": {
  "id": "5",
  "title": "Super Planner: ADHD Routine AI",
  "subtitle": "Helps users with ADHD organize tasks, track mood, and set reminders with AI-powered guidance.",
  "description": "Super Planner is a productivity and routine management app designed to support users with ADHD. It provides AI-powered breakdowns of big tasks into manageable steps, voice input for easy task entry, mood tracking, and customizable reminders. The app aims to help users maintain focus, reduce overwhelm, and improve daily productivity with a friendly and accessible interface.",
  "image": "/project6/pic6.1.jpeg",
  "images": [
    "/project5/pic1.1.jpeg",
    "/project5/pic1.2.jpeg",
    "/project5/pic1.3.jpeg"
  ],
  "video": "",
  "category": "Android",
  "tags": ["ADHD", "AI", "Tasks", "Reminders", "Voice Input", "Mood Tracker"],
  "github": "—",
  "demo": "—",
  "playStoreLink": "https://play.google.com/store/apps/details?id=super.planner.todolist.task.reminder&hl=en_US",
  "appStoreLink": "—",
  "stats": {
    "downloads": "50K+",
    "rating": 4.3,
    "users": "—",
    "reviews": "1.2K"
  },
  "timeline": {
    "duration": "—",
    "team": "— developers",
    "role": "—",
    "client": "—"
  },
  "features": [
    {
      "title": "AI Task Breakdown",
      "description": "Automatically breaks large goals into smaller actionable steps to reduce overwhelm and increase productivity."
    },
    {
      "title": "Voice Input for Tasks",
      "description": "Add tasks quickly using voice commands, making it easier to organize tasks on the go."
    },
    {
      "title": "Custom Reminders & Notifications",
      "description": "Set flexible reminders for tasks and routines to help users stay on schedule."
    },
    {
      "title": "Mood Tracking",
      "description": "Log daily moods to identify patterns and improve emotional awareness."
    },
    {
      "title": "Daily Motivation",
      "description": "Receive optional daily tips or motivational messages to encourage positive habits."
    }
  ],
  "challenges": [
  ],
  "techDetails": {
    "frontend": ["Kotlin", "Jetpack Compose", "Material Design"],
    "backend": ["Firebase Firestore", "Firebase Auth", "Cloud Functions"],
    "apis": ["Google Text-to-Speech", "Push Notifications", "AI Task Parsing"],
    "tools": ["Android Studio", "Figma", "Firebase Console", "GitHub"]
  },
  "results": [
    "50K+ downloads on Google Play",
    "4.3/5 rating from 1.2K reviews",
    "Helps ADHD users organize tasks and improve focus",
    "Daily reminders increase task completion by 30% on average",
    "Positive user feedback on AI task breakdown and mood tracking"
  ]
}
,
  "6": {
  "id": "6",
  "title": "Money Manager Expense & Budget",
  "subtitle": "Track spending, save smarter, and master your finances",
  "description": "Money Manager is a comprehensive app for expense tracking, budgeting, and financial planning. Users can log daily expenses, track multiple accounts, visualize spending patterns, and plan budgets to achieve their financial goals.",
  "image": "/project6/pic6.1.jpeg",
  "images": [
    "/project6/pic1.1.jpeg",
    "/project6/pic1.2.jpeg",
    "/project6/pic1.3.jpeg"
  ],
  "video": "",
  "category": "Finance",
  "tags": ["Kotlin", "SQLite", "Finance", "Budget Tracker", "Data Visualization"],
  "github": "https://github.com/example/money-manager",
  "demo": "https://money-manager-demo.com",
  "playStoreLink": "https://play.google.com/store/apps/details?id=com.realbyteapps.moneymanagerfree&hl=en_US",
  "appStoreLink": "https://apps.apple.com/us/app/money-manager-expense-budget/id560481810",
  "stats": {
    "downloads": "10M+",
    "rating": 4.6,
    "users": "—",
    "reviews": "438K+"
  },
  "timeline": {
    "duration": "—",
    "team": "Small team / Realbyte Inc.",
    "role": "Mobile Developer",
    "client": "Realbyte Inc."
  },
  "features": [
    {
      "title": "Expense Categorization",
      "description": "Automatically or manually categorize expenses to get clearer insights into spending habits."
    },
    {
      "title": "Budgeting Tools",
      "description": "Set spending limits, monitor budgets, and receive alerts to stay within your plan."
    },
    {
      "title": "Visual Reports",
      "description": "Pie charts, bar charts, and trend graphs to analyze spending patterns over time."
    },
    {
      "title": "Multi-Account Management",
      "description": "Track multiple accounts, including bank, cash, and credit cards, in one place."
    },
    {
      "title": "Secure Backup & Sync",
      "description": "Cloud backup and secure data syncing across devices with encryption."
    },
    {
      "title": "Recurring Transactions",
      "description": "Schedule regular bills, subscriptions, and income to automate financial tracking."
    }
  ],
  "challenges": [

  ],
  "techDetails": {
    "frontend": ["Kotlin", "Android SDK", "Custom UI Components"],
    "backend": ["SQLite", "Cloud Sync Services"],
    "apis": ["Google Drive API", "Currency Conversion API"],
    "tools": ["Android Studio", "Figma", "Firebase Console", "Analytics Tools"]
  },
  "results": [
    "10M+ downloads globally",
    "4.6/5 average rating on Play Store",
    "Ranked among Top Finance Apps in multiple countries",
    "High user retention due to intuitive UI/UX",
    "Improved user savings and budget adherence by 15% on average"
  ]
}
,
  "7": {
  "id": "7",
  "title": "My Water – Daily Drink Tracker",
  "subtitle": "Track your hydration and stay healthy with daily reminders",
  "description": "My Water is an Android hydration tracking app that helps users monitor and maintain their daily water intake. With customizable reminders, detailed stats, and visual tracking, the app promotes healthy drinking habits and consistent hydration throughout the day.",
  "image": "/project8/pic8 (1).jpeg",
  "images": [
    "/project7/pic1.1.jpeg",
    "/project7/pic1.2.jpeg",
    "/project7/pic1.3.jpeg"
  ],
  "video": "/projectvideo/video8.mp4",
  "category": "Health & Wellness",
  "tags": ["Kotlin", "Reminders", "Widgets", "Charts", "Notifications"],
  "github": "https://github.com/example/mywaterapp",
  "demo": "https://mywaterapp-demo.com",
  "playStoreLink": "https://play.google.com/store/apps/details?id=com.victorsharov.mywaterapp&hl=en_US",
  "appStoreLink": "https://apps.apple.com/us/app/my-water-daily-drink-tracker/id964748094",
  "stats": {
    "downloads": "10M+",
    "rating": 4.5,
    "users": "8M+",
    "reviews": "180K"
  },
  "timeline": {
    "duration": "1 year",
    "team": "1 developer",
    "role": "Full-stack Android Developer",
    "client": "Personal Project"
  },
  "features": [
    {
      "title": "Daily Water Tracking",
      "description": "Log water intake easily and see daily progress with visual charts."
    },
    {
      "title": "Custom Reminders",
      "description": "Receive notifications throughout the day to maintain consistent hydration."
    },
    {
      "title": "Hydration Stats",
      "description": "View daily, weekly, and monthly consumption trends to track habits over time."
    },
    {
      "title": "Drink Variety Logging",
      "description": "Track different types of drinks with customizable volumes."
    },
    {
      "title": "Widgets Support",
      "description": "Check hydration progress directly from your home screen with interactive widgets."
    },
    {
      "title": "Dark Mode",
      "description": "Switch to a night-friendly interface for easier use in low-light conditions."
    }
  ],
  "challenges": [

  ],
  "techDetails": {
    "frontend": ["Kotlin", "Jetpack Compose", "Material Design"],
    "backend": ["SQLite", "Firebase Cloud Messaging"],
    "apis": ["Google Fit API"],
    "tools": ["Android Studio", "Figma", "Postman"]
  },
  "results": [
    "10M+ downloads on Google Play",
    "4.5/5 rating with 180K reviews",
    "Millions of users improved daily hydration habits",
    "Featured in Google Play Health & Fitness category",
    "95% user retention within first month"
  ]
}
,
  "8": {
  "id": "8",
  "title": "Pedometer α ‑ Step Counter",
  "subtitle": "Track steps, monitor activity, and reach your daily goals",
  "description": "Pedometer α provides lightweight, battery-efficient step tracking using built-in sensors. Designed to encourage users to stay active, it delivers daily, weekly, and monthly activity stats, goal tracking, and seamless Apple Watch integration.",
  "image": "/project9/pic9.1.jpeg",
  "images": [
    "/project8/pic1.1.jpeg",
    "/project8/pic1.2.jpeg",
    "/project8/pic1.3.jpeg"
  ],
  "video": "/projectvideo/video9.mp4",
  "category": "Health & Wellness",
  "tags": ["Swift", "HealthKit", "Core Motion", "Apple Watch", "Widgets", "Offline Support"],
  "github": "https://github.com/example/pedometer-alpha",
  "demo": "https://pedometer-alpha-demo.com",
  "playStoreLink": "",
  "appStoreLink": "https://apps.apple.com/us/app/pedometer-%CE%B1-step-counter/id1027151285",
  "stats": {
    "downloads": "500K+",
    "rating": 4.5,
    "users": "150K+",
    "reviews": "18K"
  },
  "timeline": {
    "duration": "6 months",
    "team": "3 developers",
    "role": "iOS Developer",
    "client": "ITO Technologies, Inc."
  },
  "features": [
    {
      "title": "Battery-Efficient Step Tracking",
      "description": "Counts steps accurately using built-in sensors without draining the battery."
    },
    {
      "title": "Daily, Weekly, and Monthly Stats",
      "description": "Interactive charts help users monitor trends and stay motivated."
    },
    {
      "title": "Distance and Calorie Estimation",
      "description": "Automatically calculates distance traveled and calories burned based on steps and user profile."
    },
    {
      "title": "Goal Setting and Notifications",
      "description": "Users can set daily step goals and receive reminders to stay active."
    },
    {
      "title": "Apple Watch Integration",
      "description": "Syncs seamlessly with Apple Watch to provide real-time step updates."
    },
    {
      "title": "Offline Mode",
      "description": "Tracks activity even without an internet connection and syncs when online."
    }
  ],
  "challenges": [],
  "techDetails": {
    "frontend": ["Swift", "SwiftUI", "UIKit"],
    "backend": ["Core Data", "CloudKit"],
    "apis": ["HealthKit", "Core Motion"],
    "tools": ["Xcode", "TestFlight", "Figma", "Jira"]
  },
  "results": [
    "500K+ downloads worldwide",
    "4.5/5 rating with 18K reviews",
    "Top 5 Health & Fitness app in iOS App Store",
    "High user retention through daily goal notifications",
    "Used by 150K+ active users daily"
  ]
},
  "9": {
  "id": "9",
  "title": "DeepStateMap – Interactive War Map",
  "subtitle": "Real-time mapping of frontline movements and territorial changes in Ukraine",
  "description": "DeepStateMap is an open-source platform providing real-time updates on the Ukraine-Russia war, including frontline positions, territorial control, and military unit movements. It helps users stay informed with interactive maps, live feeds, and geospatial intelligence data.",
  "image": "/project10/pic10.1.jpeg",
  "images": [
    "/project9/pic1.1.jpeg",
    "/project9/pic1.2.jpeg",
    "/project9/pic1.3.jpeg"
  ],
  "video": "/projectvideo/video10.mp4",
  "category": "News / Mapping / Conflict Monitoring",
  "tags": ["Geospatial Intelligence", "Mapping", "Live Updates", "Interactive Maps", "Data Visualization"],
  "github": "https://github.com/deepstatemap/deepstatemap",
  "demo": "https://deepstatemap.live",
  "playStoreLink": "https://play.google.com/store/apps/details?id=ua.com.deepstatemap&hl=en_US",
  "appStoreLink": "https://apps.apple.com/app/deepstatemap/idXXXXXXXXX",
  "stats": {
    "downloads": "500K+",
    "rating": 4.4,
    "users": "approx 500K+",
    "reviews": "4.7K+"
  },
  "timeline": {
    "duration": "Since March 2023",
    "team": "Volunteer-led / small-to-medium",
    "role": "Full Stack Developer / Map Analyst",
    "client": "DeepStateUA"
  },
  "features": [
    {
      "title": "Interactive Frontline Map",
      "description": "Visualize real-time territorial changes and military movements across multiple regions."
    },
    {
      "title": "Live News Feed",
      "description": "Aggregates verified reports from multiple sources with geospatial tagging."
    },
    {
      "title": "Historical Layers",
      "description": "Review past frontlines and compare changes over time for analytical purposes."
    },
    {
      "title": "Offline Map Caching",
      "description": "Download sections of the map for offline access and low-connectivity areas."
    },
    {
      "title": "Multi-Layer Filters",
      "description": "Filter map by units, regions, or types of military assets for detailed analysis."
    },
    {
      "title": "Open Source Contributions",
      "description": "Allows the community to submit updates and corrections for transparency and speed."
    }
  ],
  "challenges": [
    
  ],
  "techDetails": {
    "frontend": ["React Native", "Mapbox SDK", "Redux"],
    "backend": ["Node.js", "Express", "MongoDB"],
    "apis": ["Geospatial API", "Push Notification API"],
    "tools": ["Figma", "Postman", "VS Code", "GitHub"]
  },
  "results": [
    "500K+ downloads within first year",
    "4.4/5 average rating across Play Store",
    "Used widely by journalists, analysts, and researchers",
    "Featured in multiple OSINT media reports",
    "Maps updated multiple times daily with user contributions"
  ]
}

};

export const getProjectById = (id: string): Project | null => {
  return projects[id] || null;
};
