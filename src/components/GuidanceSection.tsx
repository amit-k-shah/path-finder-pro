import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Star, TrendingUp, Award, ArrowRight } from "lucide-react";

export function GuidanceSection() {
  const pathways = [
    {
      category: "Mainstream Paths",
      icon: Star,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      paths: [
        { name: "IIT/NIT/IIIT", description: "Top engineering institutes", difficulty: "High", popularity: 95 },
        { name: "AIIMS", description: "Premier medical colleges", difficulty: "Very High", popularity: 98 },
        { name: "IIM/Top B-Schools", description: "Elite business schools", difficulty: "High", popularity: 92 },
      ]
    },
    {
      category: "Hidden Gems",
      icon: Award,
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50",
      paths: [
        { name: "IISc", description: "Indian Institute of Science", difficulty: "High", popularity: 78 },
        { name: "RGIPT", description: "Petroleum & Energy Institute", difficulty: "Medium", popularity: 65 },
        { name: "ISI, TIFR, CMI", description: "Research institutes", difficulty: "Very High", popularity: 72 },
      ]
    },
    {
      category: "Alternative Routes",
      icon: TrendingUp,
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      paths: [
        { name: "State Tech Universities", description: "Quality regional options", difficulty: "Medium", popularity: 82 },
        { name: "Bootcamps", description: "Intensive skill programs", difficulty: "Low", popularity: 88 },
        { name: "Integrated Research", description: "BS-MS dual degree programs", difficulty: "Medium", popularity: 70 },
      ]
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Low": return "text-green-600 bg-green-100";
      case "Medium": return "text-yellow-600 bg-yellow-100";
      case "High": return "text-orange-600 bg-orange-100";
      case "Very High": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <section id="guidance" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">🎓 Educational Pathways</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Explore Career Guidance Paths
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover mainstream opportunities, hidden gems, and alternative routes to achieve your career goals
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pathways.map((pathway, index) => (
            <div key={index} className="space-y-6">
              {/* Category Header */}
              <div className={`rounded-2xl bg-gradient-to-br ${pathway.bgColor} p-6 text-center`}>
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${pathway.color} text-white mb-4`}>
                  <pathway.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {pathway.category}
                </h3>
              </div>

              {/* Paths */}
              <div className="space-y-4">
                {pathway.paths.map((path, pathIndex) => (
                  <Card key={pathIndex} className="group hover:shadow-lg transition-all duration-300 border border-gray-100">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 mb-1">{path.name}</h4>
                          <p className="text-sm text-gray-600">{path.description}</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(path.difficulty)}`}>
                            {path.difficulty}
                          </span>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <span>{path.popularity}%</span>
                            <span>popular</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>Popularity</span>
                          <span>{path.popularity}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full bg-gradient-to-r ${pathway.color}`}
                            style={{width: `${path.popularity}%`}}
                          ></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Explore Button */}
              <Button 
                className={`w-full bg-gradient-to-r ${pathway.color} hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all duration-200 group`}
              >
                Explore {pathway.category}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Need Personalized Guidance?
              </h3>
              <p className="text-gray-600 mb-6">
                Our career counselors provide one-on-one sessions to help you choose the right path based on your unique profile and goals.
              </p>
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
                Book a Session
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-600">Success Stories</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-green-600">95%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}