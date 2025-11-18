import { motion } from "framer-motion";
import { Calendar, Users, Star, Smartphone, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ProjectsSection = () => {
  const projects = [
    // Cars Category
{
  id: 1,
  title: "Hotel Ukraina – Guest & Loyalty App",
  description: "A mobile app for guests of Hotel Ukraina in Cherkasy: book your stay, earn bonus points, access special offers and gifts during your visit.",
  image: "/project_dp_1.jpg?height=300&width=500",
  category: "Hospitality / Loyalty",
  platform: "Android/iOS",
  tags: ["Native iOS & Android", "Booking Integration", "Loyalty Points System", "Push Notifications", "Multilingual (Ukrainian/Russian/English)", "Hotel Services & Amenities"],
  playStore: "https://play.google.com/store/apps/details?id=com.loyaltyplant.partner.hotelukraina",
  appStore: "https://apps.apple.com/us/app/hotel-ukraina/id1486806227",
  stats: { downloads: "1K+", rating: 5.0, reviews: "1+", users: "1K+" },
  duration: "Ongoing maintenance",
  team: "Small in‑house / agency"
},
{
  "id": 2,
  "title": "Kyiv Offline Travel Guide",
  "description": "A comprehensive travel guide for Kyiv, offering offline maps, tourist attractions, AR features, restaurants, metro guidance, weather updates, and currency conversion for travelers.",
  "image": "/project_dp_2.jpg?height=300&width=500",
  "category": "Travel & Tourism",
  "platform": "Android",
  "tags": ["Offline Maps", "AR Features", "Travel Guide", "Restaurants & Bars", "Metro Guide", "Currency Converter", "Weather Updates", "User Reviews"],
  "playStore": "https://play.google.com/store/apps/details?id=com.discoverukraine.travel.kyiv&hl=en_US",
  "appStore": "",
  "stats": { "downloads": "10K+", "rating": 4.2, "reviews": "120+", "users": "8K+" },
  "duration": "6 months",
  "team": "3 developers"
},
    {
  id: 3,
  title: "Car Plates ‑ Ukraine",
  description: "Mobile app for searching Ukrainian license plates to retrieve vehicle details, insurance status, theft checks, and owner category using public government data.",
  image: "/project_dp_3.png?height=400&width=600",
  category: "Automotive",
  platform: "iOS",
  tags: ["Swift", "UIKit", "REST API", "Vehicle Lookup", "Insurance Check", "Theft Check", "Public Data"],
  playStore: "",
  appStore: "https://apps.apple.com/hr/app/car-plates-ukraine/id1469357619",
  stats: { downloads: "50K+", rating: 4.4, reviews: "200+", users: "35K+" },
  duration: "8 months",
  team: "2 developers"
},
{
  "id": 4,
  "title": "FitOlympia Pro – Gym Workouts",
  "description": "All‑in‑one personal trainer app with tailored workout plans, exercise tracking and motivational features for home or gym.",
  "image": "/project_dp_4.png?height=400&width=600",
  "category": "Fitness",
  "platform": "Android",
  "tags": ["Android", "Kotlin", "Room Database", "Workout Tracker", "Material Design", "Subscription"],
  "playStore": "https://play.google.com/store/apps/details?id=com.techbull.fitolympia.paid&hl=en_US",
  "stats": {
    "downloads": "100 K+",
    "rating": 4.6,
    "reviews": "1.5 K+",
    "users": "100 K+"
  },
  "duration": "–",
  "team": "–"
},
    {
  id: 5,
  title: "Super Planner: ADHD Routine AI",
  description: "Super Planner is a to-do list and routine planner designed for users with ADHD, featuring AI-powered task breakdowns, voice input, mood tracking, and reminders.",
  image: "/project_dp_5.jpg?height=400&width=600",
  category: "Productivity",
  platform: "Android",
  tags: ["AI", "ADHD", "Tasks", "Reminders", "Voice Input", "Mood Tracker"],
  playStore: "https://play.google.com/store/apps/details?id=super.planner.todolist.task.reminder&hl=en_US",
  stats: { downloads: "50K+", rating: 4.3, reviews: "1.2K", users: "—" },
  duration: "— years (since launched)",
  team: "— developers"
},
{
  "id": 6,
  "title": "Money Manager Expense & Budget",
  "description": "Comprehensive expense tracker and budget planner with features like double‑entry bookkeeping, multi‑account asset management, and visual reports.",
  "image": "/project_dp_6.jpg?height=400&width=600",
  "category": "Finance / Productivity",
  "platform": "Android / iOS",
  "tags": ["Kotlin", "SQLite", "Double‑entry bookkeeping", "Analytics", "Cloud Sync"],
  "playStore": "https://play.google.com/store/apps/details?id=com.realbyteapps.moneymanagerfree&hl=en_US",
  "stats": {
    "downloads": "10 M+",
    "rating": 4.6,
    "reviews": "438K+",
    "users": "—"
  },
  "duration": "—",
  "team": "Small team / Realbyte Inc."
},
    {
  id: 7,
  title: "My Water – Daily Drink Tracker",
  description: "Track your daily water intake and maintain healthy hydration habits with reminders and stats.",
  image: "/project_dp_7.jpeg?height=400&width=600",
  category: "Health / Wellness",
  platform: "Android",
  tags: ["Kotlin", "Reminders", "Charts", "Widgets", "Notifications"],
  playStore: "https://play.google.com/store/apps/details?id=com.victorsharov.mywaterapp&hl=en_US",
  stats: { downloads: "10M+", rating: 4.5, reviews: "180K", users: "8M+" },
  duration: "1 year",
  team: "1 developer"
}
,

    {
  "id": 8,
  "title": "Pedometer α ‑ Step Counter",
  "description": "Lightweight step counter and activity tracker with daily stats and goal tracking.",
  "image": "/project_dp_8.jpg?height=400&width=600",
  "category": "Fitness / Activity Tracker",
  "platform": "iOS",
  "tags": ["Swift", "HealthKit", "Core Motion", "Apple Watch", "Offline Support", "Daily Goals", "Widgets"],
  "playStore": "https://apps.apple.com/us/app/pedometer-%CE%B1-step-counter/id1027151285",
  "stats": { "downloads": "500K+", "rating": 4.5, "reviews": "18K", "users": "150+" },
  "duration": "6 months",
  "team": "3 developers"
},

    {
  "id": 9,
  "title": "DeepStateMap – Interactive War Map",
  "description": "Track frontline movements, territorial changes and military units in the Ukraine‑Russia war through an interactive map and live feed.",
  "image": "/project_dp_9.jpg?height=400&width=600",
  "category": "News / Mapping / Conflict Monitoring",
  "platform": "Android (and iOS preview)",
  "tags": ["Open‑Source Intelligence", "Mapping", "Geospatial", "Offline Cache", "Live Updates", "News Feed", "Interactive Layers"],
  "playStore": "https://play.google.com/store/apps/details?id=ua.com.deepstatemap",
  "stats": {
    "downloads": "500k+",
    "rating": 4.4,
    "reviews": "4.7K+",
    "users": "approx 500k+"
  },
  "duration": "Since Mar 2023 (mobile app launch)",
  "team": "Volunteer‑led / NGO (small to medium)"
}

    // Rent Apps Category
    
  ];
return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-purple-900/10 to-blue-900/10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Featured</span> <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world mobile applications developed across various industries with millions of downloads
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="project-card group"
            >
              {/* Project Image */}
              <Link to={`/project/${project.id}`} className="block relative overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Platform Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-sm">
                    <Smartphone className="h-3 w-3 mr-1" />
                    {project.platform}
                  </Badge>
                </div>
              </Link>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                    {project.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 text-yellow-400" />
                    <span className="text-sm text-muted-foreground">{project.stats.rating}</span>
                  </div>
                </div>
                 {/* Title and Details Button */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <a 
                    href={`/project/${project.id}`}
                    className="flex-shrink-0"
                  >
                    <Button size="sm" variant="secondary" className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 hover:from-blue-500/30 hover:to-purple-500/30 hover:text-blue-300 hover:shadow-lg hover:shadow-blue-500/25 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 hover:scale-105">
                      <ArrowRight className="h-4 w-4 mr-1" />
                      Details
                    </Button>
                  </a>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Project Stats */}
                <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Users className="h-3 w-3" />
                    <span>{project.stats.users}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{project.duration}</span>
                  </div>
                  <div>
                    {project.stats.downloads}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 6).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 text-xs bg-white/10 text-blue-300 rounded border border-blue-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 6 && (
                    <span className="px-2 py-1 text-xs bg-white/10 text-muted-foreground rounded">
                      +{project.tags.length - 6} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;