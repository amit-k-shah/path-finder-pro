import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Globe, Flag, GraduationCap, ArrowRight, Clock, DollarSign } from "lucide-react";

export function StudyAbroadSection() {
  const destinations = [
    {
      region: "USA/Canada",
      flag: "🇺🇸🇨🇦",
      icon: Globe,
      color: "from-red-500 to-blue-500",
      bgColor: "from-red-50 to-blue-50",
      requirements: ["GRE", "TOEFL", "IELTS"],
      services: ["SOP/LOR Help", "University Selection", "Visa Guidance", "Scholarship Search"],
      avgCost: "$30,000 - $70,000",
      duration: "2-4 years",
      topUnis: ["MIT", "Stanford", "Harvard", "University of Toronto"],
      features: ["Post-study work visa", "High salary potential", "Research opportunities"]
    },
    {
      region: "UK/Europe",
      flag: "🇬🇧🇪🇺",
      icon: Flag,
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-50 to-indigo-50",
      requirements: ["IELTS", "UCAS"],
      services: ["Erasmus Program", "Chevening Support", "Course Selection", "Accommodation"],
      avgCost: "£15,000 - £35,000",
      duration: "1-3 years",
      topUnis: ["Oxford", "Cambridge", "Imperial College", "ETH Zurich"],
      features: ["Shorter duration", "Cultural diversity", "EU work opportunities"]
    },
    {
      region: "Australia/Asia",
      flag: "🇦🇺🇸🇬",
      icon: GraduationCap,
      color: "from-green-500 to-teal-500",
      bgColor: "from-green-50 to-teal-50",
      requirements: ["IELTS", "PTE"],
      services: ["PR-friendly Courses", "Job Placement", "Work Study Balance", "Migration Path"],
      avgCost: "AU$25,000 - $45,000",
      duration: "1.5-4 years",
      topUnis: ["University of Melbourne", "ANU", "NUS", "NTU"],
      features: ["Work while studying", "PR pathway", "Lower competition"]
    }
  ];

  return (
    <section id="study-abroad" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">🌍 Global Education</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Study Abroad Opportunities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore world-class education opportunities across top destinations with comprehensive support for applications and admissions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {destinations.map((destination, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${destination.color}`}></div>
              
              <CardHeader className={`bg-gradient-to-br ${destination.bgColor} pb-8`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${destination.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                    <destination.icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl">{destination.flag}</div>
                </div>
                
                <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                  {destination.region}
                </CardTitle>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{destination.avgCost}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{destination.duration}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6 space-y-6">
                {/* Requirements */}
                <div className="space-y-3">
                  <div className="font-medium text-gray-900">Requirements:</div>
                  <div className="flex flex-wrap gap-2">
                    {destination.requirements.map((req, reqIndex) => (
                      <Badge key={reqIndex} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Services */}
                <div className="space-y-3">
                  <div className="font-medium text-gray-900">Our Services:</div>
                  <div className="grid grid-cols-2 gap-2">
                    {destination.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></div>
                        <span>{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Top Universities */}
                <div className="space-y-3">
                  <div className="font-medium text-gray-900">Top Universities:</div>
                  <div className="text-sm text-gray-600">
                    {destination.topUnis.join(", ")}
                  </div>
                </div>
                
                {/* Key Features */}
                <div className="space-y-3">
                  <div className="font-medium text-gray-900">Key Benefits:</div>
                  <div className="space-y-2">
                    {destination.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  className={`w-full bg-gradient-to-r ${destination.color} hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all duration-200 group`}
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Study Abroad Process Timeline
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Assessment", desc: "Evaluate profile & goals", time: "Week 1" },
              { step: "2", title: "Preparation", desc: "Test prep & documents", time: "Months 2-6" },
              { step: "3", title: "Applications", desc: "University applications", time: "Months 7-9" },
              { step: "4", title: "Admission", desc: "Visa & travel prep", time: "Months 10-12" },
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold text-lg mb-3">
                  {phase.step}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{phase.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{phase.desc}</p>
                <Badge variant="outline" className="text-xs">
                  {phase.time}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stats */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">2,500+</div>
              <div className="text-sm text-gray-600">Students Placed</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-600">₹50Cr+</div>
              <div className="text-sm text-gray-600">Scholarships Secured</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-600">200+</div>
              <div className="text-sm text-gray-600">Partner Universities</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-600">98%</div>
              <div className="text-sm text-gray-600">Visa Success Rate</div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Ready to Start Your Global Journey?
            </h3>
            <p className="text-gray-600 mb-4">
              Book a free consultation to discuss your study abroad plans
            </p>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
              Book Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}