import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Upload, FileText, Image, Link, Share2, Download, Eye } from "lucide-react";
import { useState } from "react";

export function PortfolioSection() {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFiles(prev => [...prev, file.name]);
    }
  };

  const supportedFormats = [
    { type: "PDF", icon: FileText, color: "text-red-600" },
    { type: "DOC/DOCX", icon: FileText, color: "text-blue-600" },
    { type: "JPG/PNG", icon: Image, color: "text-green-600" },
  ];

  const portfolioFeatures = [
    {
      icon: Link,
      title: "Shareable Links",
      description: "Generate professional portfolio links to share with employers and clients",
    },
    {
      icon: Eye,
      title: "Preview Mode",
      description: "Real-time preview of your portfolio before sharing with others",
    },
    {
      icon: Download,
      title: "Export Options",
      description: "Download your portfolio as PDF or share via multiple platforms",
    },
    {
      icon: Share2,
      title: "Social Sharing",
      description: "Directly share on LinkedIn, Twitter, and other professional networks",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 border border-blue-200 mb-6">
            <span className="text-sm font-medium">💼 Showcase Your Work</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Portfolio Upload & Sharing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create a professional portfolio to showcase your work, projects, and achievements with easy sharing capabilities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Upload Section */}
          <Card className="shadow-xl border-0">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-cyan-50 pb-8">
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <Upload className="h-6 w-6 mr-3 text-blue-600" />
                Upload Your Portfolio
              </CardTitle>
              <p className="text-gray-600">
                Drag and drop your files or click to browse
              </p>
            </CardHeader>
            
            <CardContent className="p-6">
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 ${
                  dragActive 
                    ? "border-blue-500 bg-blue-50" 
                    : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                    <Upload className="h-8 w-8" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Drop your files here
                    </h3>
                    <p className="text-gray-600 mb-4">
                      or click to select files from your computer
                    </p>
                  </div>
                  
                  <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
                    Choose Files
                  </Button>
                </div>
              </div>
              
              {/* Supported Formats */}
              <div className="mt-6">
                <div className="text-sm font-medium text-gray-700 mb-3">Supported Formats:</div>
                <div className="grid grid-cols-3 gap-3">
                  {supportedFormats.map((format, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                      <format.icon className={`h-5 w-5 ${format.color}`} />
                      <span className="text-sm font-medium text-gray-700">{format.type}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div className="mt-6">
                  <div className="text-sm font-medium text-gray-700 mb-3">Uploaded Files:</div>
                  <div className="space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-gray-900">{file}</span>
                        </div>
                        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Features Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Portfolio Features</h3>
            
            {portfolioFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600 flex items-center justify-center">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-600 to-emerald-600 text-white">
                    <Share2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Ready to Share?</h4>
                    <p className="text-gray-600 text-sm mb-4">
                      Generate your professional portfolio link and start showcasing your work
                    </p>
                  </div>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                    Generate Shareable Link
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Portfolio Templates */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Choose Your Portfolio Template
            </h3>
            <p className="text-gray-600">
              Select from professionally designed templates to showcase your work
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Minimalist", style: "Clean and simple", color: "from-gray-400 to-gray-600" },
              { name: "Creative", style: "Bold and artistic", color: "from-purple-500 to-pink-500" },
              { name: "Professional", style: "Corporate and formal", color: "from-blue-600 to-indigo-600" },
            ].map((template, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className={`w-full h-32 rounded-lg bg-gradient-to-br ${template.color} mb-4 flex items-center justify-center text-white font-bold text-lg group-hover:scale-105 transition-transform duration-200`}>
                    {template.name}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-4">{template.style}</p>
                  <Button size="sm" variant="outline" className="w-full">
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}