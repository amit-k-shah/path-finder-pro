import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Palette, 
  Monitor, 
  PenTool, 
  Video, 
  Shield, 
  Smartphone, 
  Film, 
  Languages,
  Clock,
  Star,
  ArrowRight,
  TrendingUp
} from "lucide-react";

export function MiniSkillsSection() {
  const skills = [
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Learn Adobe Creative Suite, design principles, and create stunning visuals for digital and print media.",
      duration: "4-12 weeks",
      difficulty: "Beginner",
      rating: 4.8,
      students: "15,000+",
      color: "from-pink-500 to-purple-500",
      skills: ["Photoshop", "Illustrator", "InDesign", "Figma"],
      trending: true,
    },
    {
      icon: Monitor,
      title: "UI/UX Design",
      description: "Master user interface and experience design with industry-standard tools and methodologies.",
      duration: "6-14 weeks",
      difficulty: "Intermediate",
      rating: 4.9,
      students: "12,000+",
      color: "from-blue-500 to-cyan-500",
      skills: ["Figma", "Sketch", "Prototyping", "User Research"],
      trending: true,
    },
    {
      icon: PenTool,
      title: "Blogging & SEO",
      description: "Build your content writing skills and learn search engine optimization to grow online presence.",
      duration: "4-8 weeks",
      difficulty: "Beginner",
      rating: 4.7,
      students: "18,000+",
      color: "from-green-500 to-emerald-500",
      skills: ["Content Writing", "SEO", "Analytics", "WordPress"],
      trending: false,
    },
    {
      icon: Video,
      title: "Content Creation",
      description: "Create engaging content for social media platforms and build your personal brand online.",
      duration: "3-6 weeks",
      difficulty: "Beginner",
      rating: 4.6,
      students: "20,000+",
      color: "from-orange-500 to-red-500",
      skills: ["Video Editing", "Photography", "Social Media", "Branding"],
      trending: true,
    },
    {
      icon: Shield,
      title: "Ethical Hacking",
      description: "Learn cybersecurity fundamentals and ethical hacking techniques to protect digital assets.",
      duration: "8-16 weeks",
      difficulty: "Advanced",
      rating: 4.8,
      students: "8,000+",
      color: "from-gray-700 to-gray-900",
      skills: ["Penetration Testing", "Network Security", "Linux", "Python"],
      trending: true,
    },
    {
      icon: Smartphone,
      title: "App Development",
      description: "Build mobile applications for iOS and Android using modern development frameworks.",
      duration: "10-20 weeks",
      difficulty: "Intermediate",
      rating: 4.9,
      students: "10,000+",
      color: "from-indigo-500 to-purple-500",
      skills: ["React Native", "Flutter", "iOS", "Android"],
      trending: true,
    },
    {
      icon: Film,
      title: "Animation",
      description: "Create stunning 2D and 3D animations for games, movies, and digital marketing content.",
      duration: "12-24 weeks",
      difficulty: "Intermediate",
      rating: 4.7,
      students: "6,000+",
      color: "from-yellow-500 to-orange-500",
      skills: ["After Effects", "Blender", "Maya", "Character Design"],
      trending: false,
    },
    {
      icon: Languages,
      title: "Languages",
      description: "Master foreign languages with native speakers and AI-powered learning techniques.",
      duration: "6-12 weeks",
      difficulty: "Beginner",
      rating: 4.5,
      students: "25,000+",
      color: "from-teal-500 to-blue-500",
      skills: ["Spanish", "French", "German", "Japanese"],
      trending: false,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-700 border-green-200";
      case "Intermediate": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Advanced": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <section id="mini-skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">⚡ Quick Skills</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Mini Skills Bootcamps
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master in-demand skills with our intensive, practical bootcamps designed for quick learning and immediate application
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skills.map((skill, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden relative">
              {skill.trending && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Trending
                  </Badge>
                </div>
              )}
              
              <div className={`h-1 bg-gradient-to-r ${skill.color}`}></div>
              
              <CardHeader className="pb-4">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} text-white mb-3 group-hover:scale-110 transition-transform duration-200`}>
                  <skill.icon className="h-6 w-6" />
                </div>
                
                <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                  {skill.title}
                </CardTitle>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{skill.duration}</span>
                  </div>
                  <Badge className={`${getDifficultyColor(skill.difficulty)} border text-xs`}>
                    {skill.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {skill.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="font-medium text-gray-900">{skill.rating}</span>
                    </div>
                    <span className="text-gray-500">{skill.students} students</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-700">You'll Learn:</div>
                    <div className="flex flex-wrap gap-1">
                      {skill.skills.slice(0, 2).map((skillItem, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs bg-gray-50">
                          {skillItem}
                        </Badge>
                      ))}
                      {skill.skills.length > 2 && (
                        <Badge variant="outline" className="text-xs bg-gray-50">
                          +{skill.skills.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <Button 
                  className={`w-full bg-gradient-to-r ${skill.color} hover:opacity-90 text-white shadow-md hover:shadow-lg transition-all duration-200 group`}
                >
                  Explore
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Learning Path Recommendation */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              🎯 Recommended Learning Path
            </h3>
            <p className="text-gray-600">
              Based on current market trends and job opportunities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 text-white mb-3">
                  <span className="font-bold">1</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Foundation</h4>
                <p className="text-sm text-gray-600 mb-3">Graphic Design → Content Creation</p>
                <Badge className="bg-green-100 text-green-700">8 weeks</Badge>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-3">
                  <span className="font-bold">2</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Specialization</h4>
                <p className="text-sm text-gray-600 mb-3">UI/UX Design → App Development</p>
                <Badge className="bg-blue-100 text-blue-700">16 weeks</Badge>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 text-white mb-3">
                  <span className="font-bold">3</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Advanced</h4>
                <p className="text-sm text-gray-600 mb-3">Ethical Hacking → Animation</p>
                <Badge className="bg-purple-100 text-purple-700">24 weeks</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Success Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">95%</div>
            <div className="text-sm text-gray-600">Course Completion</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-green-600">80%</div>
            <div className="text-sm text-gray-600">Job Placement</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-purple-600">50,000+</div>
            <div className="text-sm text-gray-600">Students Trained</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-orange-600">4.8/5</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}