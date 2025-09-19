import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Brain, Calculator, Heart, ArrowRight } from "lucide-react";

export function AssessmentsSection() {
  const assessments = [
    {
      icon: Brain,
      title: "Psychometric Test",
      description: "Understand your personality, work style, and core motivations to find careers that align with who you are.",
      duration: "15-20 minutes",
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-50 to-indigo-50",
    },
    {
      icon: Calculator,
      title: "Aptitude Test",
      description: "Evaluate your quantitative, verbal, and logical reasoning abilities to identify your strongest skill areas.",
      duration: "25-30 minutes",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
    },
    {
      icon: Heart,
      title: "Interest Inventory",
      description: "Discover micro-careers based on your hobbies, certificates, achievements, and personal interests.",
      duration: "10-15 minutes",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
    },
  ];

  return (
    <section id="assessments" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">🎯 Discover Your Potential</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Career Assessments
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take our scientifically-backed assessments to uncover your strengths, interests, and ideal career paths
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {assessments.map((assessment, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${assessment.color}`}></div>
              <CardHeader className={`bg-gradient-to-br ${assessment.bgColor} pb-6`}>
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${assessment.color} text-white mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <assessment.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {assessment.title}
                </CardTitle>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/70 text-sm text-gray-600">
                  {assessment.duration}
                </div>
              </CardHeader>
              
              <CardContent className="p-6 space-y-6">
                <p className="text-gray-600 leading-relaxed">
                  {assessment.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Completion Rate</span>
                    <span className="font-medium text-gray-900">94%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`h-2 rounded-full bg-gradient-to-r ${assessment.color}`} style={{width: '94%'}}></div>
                  </div>
                </div>
                
                <Button className={`w-full bg-gradient-to-r ${assessment.color} hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all duration-200 group`}>
                  Start Test
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-white rounded-full shadow-lg px-6 py-3 border border-gray-100">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-500 border-2 border-white"></div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 border-2 border-white"></div>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">12,000+</span> students have found their path
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}