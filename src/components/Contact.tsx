import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { ArrowLeft, Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, HelpCircle, User, CreditCard } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ContactProps {
  onBack?: () => void;
}

export function Contact({ onBack }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    inquiryType: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inquiryTypes = [
    { value: "general", label: "General Inquiry", icon: MessageSquare },
    { value: "technical", label: "Technical Support", icon: HelpCircle },
    { value: "account", label: "Account Issues", icon: User },
    { value: "billing", label: "Billing & Payments", icon: CreditCard },
    { value: "partnership", label: "Partnership Opportunities", icon: CheckCircle }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!formData.email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success("Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.");
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        inquiryType: "",
        message: ""
      });
    } catch (error) {
      toast.error("Failed to send message. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Support",
      content: "+1 8555 94 3886",
      description: "Mon-Fri, 9AM-6PM EST",
      link: "tel:+18555943886"
    },
    {
      icon: Mail,
      title: "Email Support",
      content: "support@wecopytrade.com",
      description: "We respond within 24 hours",
      link: "mailto:support@wecopytrade.com"
    },
    {
      icon: Clock,
      title: "Response Time",
      content: "Within 24 hours",
      description: "For all inquiries"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-blue to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="mb-6 text-white hover:bg-white/10"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Home
            </Button>
          )}
          
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Contact Our Support Team
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Get in touch with our experts for any questions about trading, accounts, or technical support. We're here to help you succeed.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-brand-blue" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                  {info.link ? (
                    <a 
                      href={info.link}
                      className="text-brand-blue hover:text-brand-orange transition-colors font-medium"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="font-medium text-brand-black">{info.content}</p>
                  )}
                  <p className="text-sm text-gray-600 mt-2">{info.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Form Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center space-x-3">
                <Send size={24} className="text-brand-blue" />
                <span>Send us a Message</span>
              </CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <Label htmlFor="inquiryType">Inquiry Type</Label>
                  <Select 
                    value={formData.inquiryType} 
                    onValueChange={(value) => handleInputChange("inquiryType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      {inquiryTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center space-x-2">
                              <Icon size={16} />
                              <span>{type.label}</span>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subject */}
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    placeholder="Brief description of your inquiry"
                  />
                </div>

                {/* Message */}
                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Please describe your question or issue in detail..."
                    className="min-h-[120px]"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.message.length}/500 characters
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="space-y-8">
            {/* Office Locations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <MapPin size={20} className="text-brand-blue" />
                  <span>Our Offices</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Canada Office */}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline" className="text-brand-blue border-brand-blue">Canada</Badge>
                    <h4 className="font-semibold">WeCopy Fintech Inc.</h4>
                  </div>
                  <p className="text-sm text-gray-600">
                    420 - 744 West Hastings St<br />
                    Vancouver, BC, V6C 1A5<br />
                    Registration No.: 765924709
                  </p>
                </div>

                {/* UK Office */}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline" className="text-brand-orange border-brand-orange">United Kingdom</Badge>
                    <h4 className="font-semibold">WECOPY FINTECH LTD</h4>
                  </div>
                  <p className="text-sm text-gray-600">
                    71-75 Shelton Street<br />
                    Covent Garden, London, WC2H 9JQ<br />
                    Registration No.: 14905703
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Help</CardTitle>
                <CardDescription>
                  Looking for immediate answers? Check our most common topics.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <HelpCircle size={16} className="mr-2" />
                    How to connect trading account
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <CreditCard size={16} className="mr-2" />
                    Payment and withdrawal help
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <User size={16} className="mr-2" />
                    Account verification process
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare size={16} className="mr-2" />
                    Copy trading guide
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4">
                <h4 className="font-semibold text-red-800 mb-2">Emergency Support</h4>
                <p className="text-sm text-red-700 mb-3">
                  For urgent trading issues or account security concerns, contact us immediately.
                </p>
                <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                  Emergency Contact
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Success Stories Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-black mb-4">
              We're Here to Help You Succeed
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our support team has helped thousands of traders resolve issues and optimize their trading experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-blue mb-2">24hrs</div>
              <div className="text-sm text-gray-600">Average Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-orange mb-2">98%</div>
              <div className="text-sm text-gray-600">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
              <div className="text-sm text-gray-600">Issues Resolved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}