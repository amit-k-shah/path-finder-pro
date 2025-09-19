import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CreditCard, Rocket, Award, ExternalLink, Calendar, IndianRupee } from "lucide-react";

export function SchemesSection() {
  const schemes = [
    {
      icon: CreditCard,
      title: "Bihar Student Credit Card",
      description: "Interest-free education loan up to ₹4 lakhs for pursuing higher education in recognized institutions.",
      amount: "Up to ₹4 Lakhs",
      eligibility: "Bihar Residents, Age 12th Pass",
      deadline: "Open Application",
      category: "Education Loan",
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      features: ["0% Interest Rate", "No Collateral Required", "Quick Approval", "Wide Course Coverage"],
      status: "Active"
    },
    {
      icon: Rocket,
      title: "Startup India Seed Fund",
      description: "Government funding for innovative startups to develop proof of concept and prototype development.",
      amount: "Up to ₹20 Lakhs",
      eligibility: "Innovative Ideas, DPIIT Recognition",
      deadline: "31st March 2024",
      category: "Startup Funding",
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      features: ["Equity-free Grant", "Mentorship Support", "Market Validation", "Investor Connect"],
      status: "Limited Time"
    },
    {
      icon: Award,
      title: "Skill India / NSDC Grants",
      description: "Skill development programs with stipend and job placement assistance across various sectors.",
      amount: "₹8,000 - ₹15,000",
      eligibility: "Age 18-35, Basic Education",
      deadline: "Ongoing",
      category: "Skill Development",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      features: ["Monthly Stipend", "Job Placement", "Industry Certification", "Free Training"],
      status: "Always Open"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-700 border-green-200";
      case "Limited Time": return "bg-orange-100 text-orange-700 border-orange-200";
      case "Always Open": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <section id="schemes" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">💰 Financial Support</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Government Schemes & Funding
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access various government schemes, scholarships, and funding opportunities to support your educational and career goals
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {schemes.map((scheme, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
              <div className={`h-1 bg-gradient-to-r ${scheme.color}`}></div>
              
              <CardHeader className={`bg-gradient-to-br ${scheme.bgColor} pb-6`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${scheme.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                    <scheme.icon className="h-7 w-7" />
                  </div>
                  <Badge className={`${getStatusColor(scheme.status)} border font-medium`}>
                    {scheme.status}
                  </Badge>
                </div>
                
                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {scheme.title}
                </CardTitle>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-lg font-bold text-gray-900">
                    <IndianRupee className="h-5 w-5" />
                    <span>{scheme.amount}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {scheme.category}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="p-6 space-y-6">
                <p className="text-gray-600 leading-relaxed">
                  {scheme.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Eligibility: </span>
                      <span className="text-sm text-gray-600">{scheme.eligibility}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Deadline: </span>
                      <span className="text-sm text-gray-600">{scheme.deadline}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-gray-700">Key Benefits:</div>
                  <div className="grid grid-cols-2 gap-2">
                    {scheme.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2 text-xs text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <Button 
                    className={`flex-1 bg-gradient-to-r ${scheme.color} hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all duration-200 group`}
                  >
                    Apply Now
                    <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Information */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">150+</div>
              <div className="text-sm text-gray-600">Active Schemes</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-600">₹500Cr+</div>
              <div className="text-sm text-gray-600">Funding Distributed</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-600">25,000+</div>
              <div className="text-sm text-gray-600">Beneficiaries</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-600">95%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Need Help Finding the Right Scheme?
            </h3>
            <p className="text-gray-600 mb-4">
              Our experts can help you identify and apply for the most suitable schemes for your profile
            </p>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
              Get Personalized Recommendations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}