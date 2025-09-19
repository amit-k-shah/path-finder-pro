import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calculator, Users, User, Calendar } from "lucide-react";
import { useState } from "react";

export function ExamCounsellingSection() {
  const [predictorData, setPredictorData] = useState({
    rank: "",
    category: "",
    state: "",
  });

  const counsellingOptions = [
    {
      icon: User,
      title: "One-on-One Sessions",
      description: "Personal guidance with experienced counselors for exam strategy and college selection.",
      duration: "60 minutes",
      price: "₹999",
      features: ["Personalized strategy", "College list preparation", "Document guidance", "Follow-up support"],
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: Users,
      title: "Group Workshops",
      description: "Interactive sessions covering exam patterns, preparation tips, and admission processes.",
      duration: "120 minutes",
      price: "₹299",
      features: ["Group discussions", "Expert tips", "Q&A sessions", "Resource materials"],
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="exam-counselling" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">📊 Exam Strategy</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Exam Counselling & Seat Prediction
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get expert guidance for exam preparation and use our advanced seat predictor to find your best college options
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* JEE Seat Predictor */}
          <Card className="shadow-xl border-0 overflow-hidden">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 pb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white mb-4">
                <Calculator className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                JEE Seat Predictor
              </CardTitle>
              <p className="text-gray-600">
                Enter your details to predict possible colleges and branches
              </p>
            </CardHeader>
            
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">JEE Main Rank</label>
                  <Input
                    type="number"
                    placeholder="Enter your rank"
                    value={predictorData.rank}
                    onChange={(e) => setPredictorData({ ...predictorData, rank: e.target.value })}
                    className="bg-white border-gray-200 focus:border-blue-500"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Category</label>
                  <Select value={predictorData.category} onValueChange={(value) => setPredictorData({ ...predictorData, category: value })}>
                    <SelectTrigger className="bg-white border-gray-200 focus:border-blue-500">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="obc">OBC</SelectItem>
                      <SelectItem value="sc">SC</SelectItem>
                      <SelectItem value="st">ST</SelectItem>
                      <SelectItem value="ews">EWS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Home State</label>
                  <Select value={predictorData.state} onValueChange={(value) => setPredictorData({ ...predictorData, state: value })}>
                    <SelectTrigger className="bg-white border-gray-200 focus:border-blue-500">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="delhi">Delhi</SelectItem>
                      <SelectItem value="maharashtra">Maharashtra</SelectItem>
                      <SelectItem value="karnataka">Karnataka</SelectItem>
                      <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                      <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                      <SelectItem value="bihar">Bihar</SelectItem>
                      <SelectItem value="west-bengal">West Bengal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg">
                Predict Colleges
              </Button>
              
              <div className="text-center text-sm text-gray-500">
                <span className="font-medium text-gray-900">15,000+</span> successful predictions made
              </div>
            </CardContent>
          </Card>

          {/* Counselling Options */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Counselling Options</h3>
            
            {counsellingOptions.map((option, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br ${option.color} text-white flex items-center justify-center`}>
                      <option.icon className="h-6 w-6" />
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-gray-900">{option.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg text-gray-900">{option.price}</div>
                          <div className="text-sm text-gray-500">{option.duration}</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        {option.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <Button 
                        className={`w-full bg-gradient-to-r ${option.color} hover:opacity-90 text-white shadow-md hover:shadow-lg transition-all duration-200`}
                      >
                        {option.title === "One-on-One Sessions" ? "Book Session" : "Join Workshop"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <Calendar className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-green-600">2,500+</div>
                <div className="text-sm text-gray-600">Students Counselled</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">92%</div>
                <div className="text-sm text-gray-600">Got Preferred College</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">4.8/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}