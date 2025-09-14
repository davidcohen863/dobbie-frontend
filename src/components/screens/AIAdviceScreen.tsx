import { useState } from 'react';
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Camera, Upload, AlertTriangle, CheckCircle, Calendar, Clock, ArrowLeft } from 'lucide-react';

interface AIAdviceScreenProps {
  onBack?: () => void;
}

export function AIAdviceScreen({ onBack }: AIAdviceScreenProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAdvice, setHasAdvice] = useState(false);

  const handleImageUpload = () => {
    // Simulate image upload and analysis
    setUploadedImage("https://images.unsplash.com/photo-1559725482-8f2970cb2b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwZG9nJTIwYXZhdGFyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3Njc0MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral");
    setIsAnalyzing(true);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasAdvice(true);
    }, 3000);
  };

  const mockAdvice = {
    riskLevel: 'low',
    summary: 'Your dog appears healthy and happy! The photo shows normal behavior and good body condition.',
    recommendations: [
      'Continue current feeding schedule',
      'Maintain regular exercise routine',
      'Monitor for any changes in behavior'
    ],
    concerns: [],
    confidence: 92
  };

  return (
    <div className="h-full bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent/20 to-accent/10 px-6 py-6">
        <div className="flex items-center space-x-4 mb-4">
          {onBack && (
            <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">AI Health Check</h1>
            <p className="text-gray-600 mt-1">Get instant advice from our AI assistant</p>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="text-center py-4">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">🤖</span>
          </div>
          <p className="text-sm text-gray-600">Upload a photo for AI-powered wellness insights</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Upload Section */}
        {!uploadedImage && (
          <Card className="p-8 bg-white rounded-xl border-2 border-dashed border-gray-200 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                <Camera size={24} className="text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload a Photo</h3>
                <p className="text-gray-600 mb-4">
                  Take or upload a clear photo of your dog for AI analysis
                </p>
              </div>
              <div className="space-y-3">
                <Button 
                  onClick={handleImageUpload}
                  className="w-full bg-primary text-white hover:bg-primary/90"
                >
                  <Camera size={16} className="mr-2" />
                  Take Photo
                </Button>
                <Button 
                  onClick={handleImageUpload}
                  variant="outline" 
                  className="w-full border-gray-300"
                >
                  <Upload size={16} className="mr-2" />
                  Upload from Gallery
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Uploaded Image */}
        {uploadedImage && (
          <Card className="p-4 bg-white rounded-xl border-0 shadow-sm">
            <div className="flex items-center space-x-4 mb-4">
              <ImageWithFallback
                src={uploadedImage}
                alt="Uploaded dog photo"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Photo uploaded</h3>
                <p className="text-sm text-gray-600">Ready for analysis</p>
              </div>
              {isAnalyzing && (
                <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
              )}
              {hasAdvice && (
                <CheckCircle size={20} className="text-green-500" />
              )}
            </div>
          </Card>
        )}

        {/* Analysis Loading */}
        {isAnalyzing && (
          <Card className="p-6 bg-white rounded-xl border-0 shadow-sm">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Analyzing Photo...</h3>
                <p className="text-gray-600">Our AI is examining your dog's health indicators</p>
              </div>
            </div>
          </Card>
        )}

        {/* AI Advice Results */}
        {hasAdvice && (
          <div className="space-y-4">
            {/* Risk Assessment */}
            <Card className="p-6 bg-white rounded-xl border-0 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Health Assessment</h3>
                <Badge 
                  className={`${
                    mockAdvice.riskLevel === 'low' 
                      ? 'bg-green-100 text-green-700' 
                      : mockAdvice.riskLevel === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {mockAdvice.riskLevel === 'low' && <CheckCircle size={14} className="mr-1" />}
                  {mockAdvice.riskLevel === 'medium' && <AlertTriangle size={14} className="mr-1" />}
                  {mockAdvice.riskLevel === 'high' && <AlertTriangle size={14} className="mr-1" />}
                  {mockAdvice.riskLevel} risk
                </Badge>
              </div>
              
              <p className="text-gray-700 mb-4">{mockAdvice.summary}</p>
              
              <div className="flex items-center text-sm text-gray-600">
                <span>Confidence: {mockAdvice.confidence}%</span>
              </div>
            </Card>

            {/* Recommendations */}
            <Card className="p-6 bg-white rounded-xl border-0 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Actions</h3>
              <div className="space-y-3">
                {mockAdvice.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                className="h-12 bg-primary text-white hover:bg-primary/90"
                onClick={() => console.log('Log event')}
              >
                <Calendar size={16} className="mr-2" />
                Log Event
              </Button>
              <Button 
                variant="outline" 
                className="h-12 border-primary text-primary hover:bg-primary/5"
                onClick={() => console.log('Create reminder')}
              >
                <Clock size={16} className="mr-2" />
                Set Reminder
              </Button>
            </div>

            {/* Disclaimer */}
            <Card className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start space-x-3">
                <AlertTriangle size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-amber-800 mb-1">Important Disclaimer</p>
                  <p className="text-xs text-amber-700">
                    This AI analysis is for informational purposes only and should not replace professional veterinary advice. 
                    Always consult with a qualified veterinarian for serious health concerns.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Tips Card */}
        {!uploadedImage && (
          <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-0 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-3">📸 Photo Tips</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                <span>Ensure good lighting and clear visibility</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                <span>Capture your dog's full body or specific areas of concern</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                <span>Avoid blurry or distant shots</span>
              </li>
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}