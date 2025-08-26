import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface Testimonial {
  text: string;
  name: string;
  location: string;
  platform?: string;
  category: "copier" | "master" | "beginner" | "experienced";
}

const testimonials: Testimonial[] = [
  // Copier Experiences (1-25)
  {
    text: "I started as a Copier and quickly grew my portfolio with expert traders. Seamless and reliable.",
    name: "Sarah J.",
    location: "Canada", 
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "Copying top traders saved me years of learning. I earn daily without stress.",
    name: "Daniel K.",
    location: "USA",
    platform: "Twitter", 
    category: "copier"
  },
  {
    text: "Make My Trade made investing easy. I set it, forget it, and profits come in.",
    name: "Priya K.",
    location: "India",
    platform: "Facebook",
    category: "copier"
  },
  {
    text: "Great way to diversify my investments. Secure and transparent.",
    name: "Amit P.",
    location: "India",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "I was new to Forex, but copying pros gave me confidence.",
    name: "Linda S.",
    location: "UK",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "No more sleepless nights watching charts. I just copy reliable traders.",
    name: "Rakesh G.",
    location: "India",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "Perfect for busy professionals. I trade while working full-time.",
    name: "Emily D.",
    location: "Australia",
    platform: "Facebook",
    category: "copier"
  },
  {
    text: "I love the instant execution. No delays, no errors.",
    name: "Omar H.",
    location: "UAE",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "Simple UI, transparent profits, and real growth.",
    name: "Neha R.",
    location: "India",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "I doubled my portfolio in 4 months by following top masters.",
    name: "Jacob T.",
    location: "Germany",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "Trustworthy and secure. I feel safe investing here.",
    name: "Ananya S.",
    location: "India",
    platform: "Facebook",
    category: "copier"
  },
  {
    text: "I can withdraw anytime, and that builds confidence.",
    name: "Alex W.",
    location: "Canada",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "The notifications help me track my performance easily.",
    name: "Ravi K.",
    location: "India",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "I recommend this to my friends for passive income.",
    name: "Stephanie L.",
    location: "USA",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "It feels like having a personal mentor in trading.",
    name: "Mohit B.",
    location: "India",
    platform: "Facebook",
    category: "copier"
  },
  {
    text: "I'm finally earning while spending more time with family.",
    name: "Grace H.",
    location: "UK",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "One of the best platforms for beginners to get started.",
    name: "Sanjay P.",
    location: "India",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "Reliable payouts. Never faced delays.",
    name: "Jennifer C.",
    location: "USA",
    platform: "Facebook",
    category: "copier"
  },
  {
    text: "The verification process is smooth and secure.",
    name: "Aditya R.",
    location: "India",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "I can copy multiple masters at once – great diversification.",
    name: "Martin F.",
    location: "Netherlands",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "Even small investments give me steady growth.",
    name: "Kavya D.",
    location: "India",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "I've learned a lot by watching masters trade.",
    name: "Samuel J.",
    location: "South Africa",
    platform: "Facebook",
    category: "copier"
  },
  {
    text: "The support team responds quickly. Professional service.",
    name: "Noor A.",
    location: "Malaysia",
    platform: "Twitter",
    category: "copier"
  },
  {
    text: "The app works seamlessly on mobile too.",
    name: "Elena G.",
    location: "Spain",
    platform: "LinkedIn",
    category: "copier"
  },
  {
    text: "Best decision for passive income. Secure and transparent.",
    name: "Priya K.",
    location: "India",
    platform: "Facebook",
    category: "copier"
  },
  
  // Master Traders' Experiences (26-50)
  {
    text: "As a Master, I earn not just from my trades but from copiers worldwide. Fantastic model.",
    name: "Michael R.",
    location: "USA",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "It feels great to help others grow while boosting my own income.",
    name: "Akash M.",
    location: "India",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "The commissions system is fair and transparent.",
    name: "Linda P.",
    location: "UK",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "Every copier adds to my monthly income. Brilliant idea.",
    name: "Hassan K.",
    location: "UAE",
    platform: "Facebook",
    category: "master"
  },
  {
    text: "I love sharing my strategies with a global audience.",
    name: "David L.",
    location: "Australia",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "The analytics dashboard helps me track my performance.",
    name: "Harshita N.",
    location: "India",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "I never imagined I could monetize my trading skills this way.",
    name: "Peter G.",
    location: "Germany",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "The more consistent I trade, the more copiers I attract.",
    name: "Shalini R.",
    location: "India",
    platform: "Facebook",
    category: "master"
  },
  {
    text: "This model motivates me to trade responsibly.",
    name: "Chris T.",
    location: "Canada",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "I've built a community of 500+ copiers in 6 months.",
    name: "Rajesh P.",
    location: "India",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "Steady passive income from copier commissions.",
    name: "Sofia A.",
    location: "Bulgaria",
    platform: "Facebook",
    category: "master"
  },
  {
    text: "Make My Trade gave me recognition as a pro trader.",
    name: "Anil K.",
    location: "India",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "Trading feels more rewarding with this platform.",
    name: "Megan C.",
    location: "USA",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "I trust the platform with my strategies.",
    name: "Yuval D.",
    location: "Israel",
    platform: "Facebook",
    category: "master"
  },
  {
    text: "I can showcase my performance with verified stats.",
    name: "Rohit S.",
    location: "India",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "Copiers appreciate transparency – and I earn extra.",
    name: "Anna G.",
    location: "Poland",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "The withdrawal system is smooth and fast.",
    name: "Gaurav M.",
    location: "India",
    platform: "Facebook",
    category: "master"
  },
  {
    text: "My reputation as a master trader has grown globally.",
    name: "Daniel R.",
    location: "Brazil",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "The platform respects both masters and copiers equally.",
    name: "Fatima H.",
    location: "Morocco",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "It feels like teaching, but with rewards.",
    name: "Joseph K.",
    location: "Philippines",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "Consistent earnings make this my main trading hub.",
    name: "Kavita P.",
    location: "India",
    platform: "Facebook",
    category: "master"
  },
  {
    text: "No hidden charges. 100% transparent system.",
    name: "Adam Z.",
    location: "Czech Republic",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "This is the future of collaborative trading.",
    name: "Prakash N.",
    location: "India",
    platform: "LinkedIn",
    category: "master"
  },
  {
    text: "Being a master here improved my own trading discipline.",
    name: "Emily B.",
    location: "New Zealand",
    platform: "Twitter",
    category: "master"
  },
  {
    text: "Fantastic model where everyone wins.",
    name: "Michael R.",
    location: "USA",
    platform: "Facebook",
    category: "master"
  },

  // Beginners & New Users (51-75)
  {
    text: "I joined with zero trading knowledge and now earn weekly.",
    name: "Alok S.",
    location: "India",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "Perfect place to start investing with guidance.",
    name: "Maria D.",
    location: "Mexico",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "I feel safe knowing experts handle my trades.",
    name: "Pooja K.",
    location: "India",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "As a student, this is a great side income source.",
    name: "Kevin J.",
    location: "USA",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "My first withdrawal was smooth. Trust gained.",
    name: "Seema R.",
    location: "India",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "Copy trading is the smartest way to start investing.",
    name: "Naveen P.",
    location: "India",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "I was skeptical, but results proved me wrong.",
    name: "Aisha L.",
    location: "Pakistan",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "Customer support guided me step by step.",
    name: "George B.",
    location: "Greece",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "I can start small and scale slowly.",
    name: "Shruti M.",
    location: "India",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "Learning while earning – best combination.",
    name: "Rohit G.",
    location: "India",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "Safe, transparent, and beginner-friendly.",
    name: "Clara J.",
    location: "Portugal",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "No complex charts to read. Just copy and relax.",
    name: "Mohan P.",
    location: "India",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "I feel empowered as an investor.",
    name: "Diana F.",
    location: "Romania",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "This platform is my first step into trading.",
    name: "Arjun K.",
    location: "India",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "Easy registration and instant access.",
    name: "Sara P.",
    location: "Turkey",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "I can finally say I'm an investor.",
    name: "Rajeev S.",
    location: "India",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "Every day feels like growth.",
    name: "Lucas M.",
    location: "Argentina",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "I never thought trading could be this stress-free.",
    name: "Rina T.",
    location: "Japan",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "This gave me financial confidence.",
    name: "Harpreet K.",
    location: "India",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "Even my small savings now generate returns.",
    name: "Ben A.",
    location: "UK",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "I wish I started earlier.",
    name: "Sneha J.",
    location: "India",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "The dashboard is intuitive and simple.",
    name: "Alan S.",
    location: "Ireland",
    platform: "LinkedIn",
    category: "beginner"
  },
  {
    text: "No need to be an expert – just copy experts.",
    name: "Farah M.",
    location: "Egypt",
    platform: "Twitter",
    category: "beginner"
  },
  {
    text: "I started with $100 and already see growth.",
    name: "Deepak K.",
    location: "India",
    platform: "Facebook",
    category: "beginner"
  },
  {
    text: "Highly recommended for anyone new to trading.",
    name: "Julia R.",
    location: "Chile",
    platform: "LinkedIn",
    category: "beginner"
  },

  // Experienced Traders & Professionals (76-100)
  {
    text: "I've tried other platforms, but this is the most reliable.",
    name: "Vikram P.",
    location: "India",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "Great risk management tools for professionals.",
    name: "Monica L.",
    location: "Italy",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "Execution speed is excellent.",
    name: "Sameer R.",
    location: "India",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "The copier-master model is a game-changer.",
    name: "Andrew K.",
    location: "Australia",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "Professional traders get true recognition here.",
    name: "Shraddha D.",
    location: "India",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "I attract global copiers because of performance stats.",
    name: "Ahmed S.",
    location: "Egypt",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "Finally a platform that values both sides of trading.",
    name: "Catherine B.",
    location: "France",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "The growth in my copier base is motivating.",
    name: "Jatin P.",
    location: "India",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "This aligns traders and investors perfectly.",
    name: "Lily W.",
    location: "Singapore",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "Perfect blend of transparency and opportunity.",
    name: "Rahul K.",
    location: "India",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "Every feature feels designed for real traders.",
    name: "Olga M.",
    location: "Russia",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "Best tool for professional portfolio managers.",
    name: "Shubham R.",
    location: "India",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "The affiliate option adds extra income.",
    name: "Karen D.",
    location: "Denmark",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "It's more than a platform – it's a trading community.",
    name: "Nikhil P.",
    location: "India",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "I rely on this for my daily trading business.",
    name: "Victor L.",
    location: "Venezuela",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "Safe, fast, and reliable – exactly what pros need.",
    name: "Megha S.",
    location: "India",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "Data transparency builds copier trust.",
    name: "Lorenzo F.",
    location: "Italy",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "Trading + networking = smart model.",
    name: "Tarun K.",
    location: "India",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "Scalable for both small and big portfolios.",
    name: "Grace P.",
    location: "Philippines",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "Payouts always on time, which builds loyalty.",
    name: "Anand J.",
    location: "India",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "It encourages me to stay disciplined as a trader.",
    name: "Fiona M.",
    location: "Scotland",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "Best system for building passive income streams.",
    name: "Harish R.",
    location: "India",
    platform: "Twitter",
    category: "experienced"
  },
  {
    text: "The affiliate + copier system is unbeatable.",
    name: "Paul G.",
    location: "Germany",
    platform: "LinkedIn",
    category: "experienced"
  },
  {
    text: "I trust Make My Trade as my main trading platform.",
    name: "Sunita K.",
    location: "India",
    platform: "Facebook",
    category: "experienced"
  },
  {
    text: "Truly a win-win platform for both masters and copiers.",
    name: "David S.",
    location: "Sweden",
    platform: "Twitter",
    category: "experienced"
  }
];

interface TestimonialsProps {
  onBack?: () => void;
}

export function Testimonials({ onBack }: TestimonialsProps) {
  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case "copier":
        return "bg-blue-100 text-blue-800";
      case "master":
        return "bg-brand-orange/10 text-brand-orange";
      case "beginner":
        return "bg-green-100 text-green-800";
      case "experienced":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "LinkedIn":
        return "💼";
      case "Twitter":
        return "🐦";
      case "Facebook":
        return "📘";
      default:
        return "💬";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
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
              What Our Users Say
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              100+ real experiences from Masters, Copiers, Beginners, and Professional Traders worldwide
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 max-w-2xl mx-auto">
              <div>
                <div className="text-2xl font-bold">25</div>
                <div className="text-sm opacity-75">Copier Stories</div>
              </div>
              <div>
                <div className="text-2xl font-bold">25</div>
                <div className="text-sm opacity-75">Master Traders</div>
              </div>
              <div>
                <div className="text-2xl font-bold">25</div>
                <div className="text-sm opacity-75">New Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold">25</div>
                <div className="text-sm opacity-75">Professionals</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-blue to-brand-orange rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.split(' ')[0][0]}{testimonial.name.split(' ')[1]?.[0] || ''}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-brand-black">{testimonial.name}</h4>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getCategoryBadgeColor(testimonial.category)}`}
                      >
                        {testimonial.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>

                <blockquote className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  {testimonial.platform && (
                    <div className="flex items-center space-x-1 text-gray-500">
                      <span className="text-sm">{getPlatformIcon(testimonial.platform)}</span>
                      <span className="text-xs">{testimonial.platform}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-black mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Start your journey with Make My Trade today and become part of our growing community of successful traders and investors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-3"
            >
              Start Trading Now
            </Button>
            <Button 
              variant="outline" 
              className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white px-8 py-3"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}