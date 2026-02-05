// // src/components/Landing/ProfessionalLanding.jsx - NEW FILE
// import React, { useState } from 'react';
// import {
//   GraduationCap,
//   Sparkles,
//   Brain,
//   Users,
//   TrendingUp,
//   Award,
//   Shield,
//   Clock,
//   CheckCircle,
//   ArrowRight,
//   PlayCircle,
//   ChevronRight,
//   Star,
//   Globe,
//   BookOpen,
//   Zap,
//   Rocket,
//   Target
// } from 'lucide-react';

// const ProfessionalLanding = ({ onGetStarted, onSignIn }) => {
//   const [activeFeature, setActiveFeature] = useState(0);

//   const features = [
//     {
//       icon: Brain,
//       title: "AI-Powered Learning",
//       description: "Intelligent algorithms adapt to your learning style and pace",
//       color: "from-blue-500 to-cyan-500"
//     },
//     {
//       icon: BookOpen,
//       title: "Smart Content Analysis",
//       description: "Upload documents and get instant summaries, quizzes, and flashcards",
//       color: "from-purple-500 to-pink-500"
//     },
//     {
//       icon: TrendingUp,
//       title: "Personalized Paths",
//       description: "Custom learning journeys based on your goals and interests",
//       color: "from-green-500 to-emerald-500"
//     },
//     {
//       icon: Award,
//       title: "Progress Tracking",
//       description: "Detailed analytics and achievement tracking",
//       color: "from-orange-500 to-amber-500"
//     }
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Computer Science Student",
//       content: "This platform revolutionized how I study. The AI-generated quizzes are incredibly helpful!",
//       rating: 5
//     },
//     {
//       name: "Michael Chen",
//       role: "Data Analyst",
//       content: "The personalized course recommendations saved me hours of searching for relevant content.",
//       rating: 5
//     },
//     {
//       name: "Dr. Emily Rodriguez",
//       role: "Professor",
//       content: "Perfect tool for educators to create engaging study materials quickly.",
//       rating: 4
//     }
//   ];

//   const stats = [
//     { value: "10K+", label: "Active Learners", icon: Users },
//     { value: "95%", label: "Satisfaction Rate", icon: Star },
//     { value: "50K+", label: "Documents Analyzed", icon: BookOpen },
//     { value: "24/7", label: "AI Support", icon: Clock }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Navigation */}
//       <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-3">
//               <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg">
//                 <GraduationCap className="w-7 h-7 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                   LearnAssist Pro
//                 </h1>
//                 <p className="text-xs text-gray-500">AI Learning Platform</p>
//               </div>
//             </div>
//             <div className="hidden md:flex items-center space-x-6">
//               <a href="#features" className="text-gray-600 hover:text-indigo-600 font-medium">Features</a>
//               <a href="#how-it-works" className="text-gray-600 hover:text-indigo-600 font-medium">How it Works</a>
//               <a href="#testimonials" className="text-gray-600 hover:text-indigo-600 font-medium">Testimonials</a>
//               <a href="#pricing" className="text-gray-600 hover:text-indigo-600 font-medium">Pricing</a>
//             </div>
//             <div className="flex items-center space-x-4">
//               <button
//                 onClick={onSignIn}
//                 className="text-gray-700 hover:text-indigo-700 font-medium px-4 py-2"
//               >
//                 Sign In
//               </button>
//               <button
//                 onClick={onGetStarted}
//                 className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transition-all hover:scale-105 flex items-center space-x-2"
//               >
//                 <span>Get Started Free</span>
//                 <ArrowRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full mb-6">
//                 <Sparkles className="w-4 h-4" />
//                 <span className="text-sm font-medium">AI-Powered Learning Platform</span>
//               </div>
              
//               <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
//                 Learn Smarter,{" "}
//                 <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                   Not Harder
//                 </span>
//               </h1>
              
//               <p className="text-xl text-gray-600 mt-6 mb-8 max-w-2xl">
//                 Transform your learning experience with AI-powered tools that create personalized study materials, 
//                 track your progress, and accelerate your knowledge acquisition.
//               </p>
              
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <button
//                   onClick={onGetStarted}
//                   className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-medium hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
//                 >
//                   <span>Start Learning Free</span>
//                   <Rocket className="w-5 h-5" />
//                 </button>
                
//                 <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center justify-center space-x-2">
//                   <PlayCircle className="w-5 h-5" />
//                   <span>Watch Demo</span>
//                 </button>
//               </div>
              
//               <div className="mt-8 flex items-center space-x-4">
//                 <div className="flex -space-x-2">
//                   {[1, 2, 3, 4].map((i) => (
//                     <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-r from-blue-400 to-purple-400"></div>
//                   ))}
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium text-gray-900">Join 10,000+ learners</p>
//                   <div className="flex items-center">
//                     {[1, 2, 3, 4, 5].map((i) => (
//                       <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
//                     ))}
//                     <span className="ml-2 text-sm text-gray-600">4.9/5 rating</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative">
//               <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
//                 <div className="grid grid-cols-2 gap-4">
//                   {[
//                     { icon: Brain, title: "Smart Quizzes", color: "bg-blue-100 text-blue-600" },
//                     { icon: BookOpen, title: "PDF Analysis", color: "bg-purple-100 text-purple-600" },
//                     { icon: TrendingUp, title: "Progress", color: "bg-green-100 text-green-600" },
//                     { icon: Users, title: "Community", color: "bg-orange-100 text-orange-600" }
//                   ].map((item, idx) => (
//                     <div key={idx} className="bg-gray-50 p-4 rounded-xl hover:shadow-md transition-shadow">
//                       <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mb-3`}>
//                         <item.icon className="w-6 h-6" />
//                       </div>
//                       <h3 className="font-medium text-gray-900">{item.title}</h3>
//                     </div>
//                   ))}
//                 </div>
                
//                 <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
//                   <div className="flex items-center">
//                     <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
//                       <Zap className="w-6 h-6 text-white" />
//                     </div>
//                     <div className="ml-4">
//                       <h3 className="font-bold text-gray-900">Try AI Features Now</h3>
//                       <p className="text-sm text-gray-600">No signup required for demo</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Decorative elements */}
//               <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"></div>
//               <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full opacity-20"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {stats.map((stat, idx) => {
//               const Icon = stat.icon;
//               return (
//                 <div key={idx} className="text-center">
//                   <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl mb-4">
//                     <Icon className="w-8 h-8 text-indigo-600" />
//                   </div>
//                   <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
//                   <div className="text-gray-600">{stat.label}</div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="py-20 bg-gradient-to-b from-white to-gray-50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full mb-4">
//               <Sparkles className="w-4 h-4" />
//               <span className="text-sm font-medium">Powerful Features</span>
//             </div>
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Everything You Need to{" "}
//               <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                 Accelerate Learning
//               </span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               From document analysis to personalized courses, we provide all tools for effective learning.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature, idx) => {
//               const Icon = feature.icon;
//               return (
//                 <div
//                   key={idx}
//                   className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all hover:scale-105 cursor-pointer ${
//                     activeFeature === idx ? 'ring-2 ring-indigo-500' : ''
//                   }`}
//                   onClick={() => setActiveFeature(idx)}
//                 >
//                   <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
//                     <Icon className="w-7 h-7 text-white" />
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
//                   <p className="text-gray-600">{feature.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section id="how-it-works" className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Simple,{" "}
//               <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                 Effective Process
//               </span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Get started in minutes and see immediate results
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-12">
//             {[
//               {
//                 step: "01",
//                 title: "Upload & Analyze",
//                 description: "Upload your study materials or choose from our library",
//                 icon: UploadIcon
//               },
//               {
//                 step: "02",
//                 title: "AI Processing",
//                 description: "Our AI generates summaries, quizzes, and learning paths",
//                 icon: Brain
//               },
//               {
//                 step: "03",
//                 title: "Learn & Track",
//                 description: "Study with personalized materials and track progress",
//                 icon: Target
//               }
//             ].map((step, idx) => (
//               <div key={idx} className="relative">
//                 <div className="absolute -left-6 top-12 w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
//                   {step.step}
//                 </div>
//                 <div className="bg-gray-50 rounded-2xl p-8 ml-12">
//                   <div className="w-14 h-14 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-6">
//                     <step.icon className="w-7 h-7 text-indigo-600" />
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
//                   <p className="text-gray-600">{step.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Trusted by{" "}
//               <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                 Learners Worldwide
//               </span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               See what our community has to say about their learning journey
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, idx) => (
//               <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
//                 <div className="flex items-center mb-6">
//                   <div className="w-12 h-12 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full flex items-center justify-center">
//                     <span className="font-bold text-indigo-600">
//                       {testimonial.name.charAt(0)}
//                     </span>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
//                     <p className="text-sm text-gray-600">{testimonial.role}</p>
//                   </div>
//                 </div>
                
//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
//                   ))}
//                 </div>
                
//                 <p className="text-gray-700 italic">"{testimonial.content}"</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
//         <div className="max-w-4xl mx-auto px-6 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
//             Ready to Transform Your Learning?
//           </h2>
//           <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
//             Join thousands of learners who are already accelerating their education with AI-powered tools.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button
//               onClick={onGetStarted}
//               className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
//             >
//               <span>Start Free Trial</span>
//               <ArrowRight className="w-5 h-5" />
//             </button>
            
//             <button
//               onClick={onSignIn}
//               className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all"
//             >
//               Sign In to Account
//             </button>
//           </div>
          
//           <p className="text-indigo-200 mt-8 text-sm">
//             No credit card required • 14-day free trial • Cancel anytime
//           </p>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-12">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-4 gap-8">
//             <div>
//               <div className="flex items-center space-x-3 mb-6">
//                 <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg">
//                   <GraduationCap className="w-6 h-6" />
//                 </div>
//                 <div>
//                   <h3 className="font-bold text-lg">LearnAssist Pro</h3>
//                   <p className="text-gray-400 text-sm">AI Learning Platform</p>
//                 </div>
//               </div>
//               <p className="text-gray-400">
//                 Empowering learners worldwide with AI-powered education tools.
//               </p>
//             </div>
            
//             <div>
//               <h4 className="font-bold mb-4">Product</h4>
//               <ul className="space-y-2">
//                 <li><a href="#" className="text-gray-400 hover:text-white">Features</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">Pricing</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">Use Cases</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">API</a></li>
//               </ul>
//             </div>
            
//             <div>
//               <h4 className="font-bold mb-4">Company</h4>
//               <ul className="space-y-2">
//                 <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
//               </ul>
//             </div>
            
//             <div>
//               <h4 className="font-bold mb-4">Connect</h4>
//               <ul className="space-y-2">
//                 <li><a href="#" className="text-gray-400 hover:text-white">Twitter</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">LinkedIn</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">GitHub</a></li>
//                 <li><a href="#" className="text-gray-400 hover:text-white">Discord</a></li>
//               </ul>
//             </div>
//           </div>
          
//           <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
//             <p>© {new Date().getFullYear()} LearnAssist Pro. All rights reserved.</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// // Helper component for Upload icon
// const UploadIcon = (props) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
//     <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
//     <polyline points="17 8 12 3 7 8" />
//     <line x1="12" y1="3" x2="12" y2="15" />
//   </svg>
// );

// export default ProfessionalLanding;


// src/components/Landing/ProfessionalLanding.jsx - FINAL VERSION
import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Brain,
  BookOpen,
  TrendingUp,
  Award,
  ArrowRight,
  Rocket,
  Target
} from 'lucide-react';

const ProfessionalLanding = ({ onGetStarted, onSignIn }) => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Intelligent algorithms adapt to your learning style and pace",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: BookOpen,
      title: "Smart Content Analysis",
      description: "Upload documents and get instant summaries, quizzes, and flashcards",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "Personalized Paths",
      description: "Custom learning journeys based on your goals and interests",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Award,
      title: "Progress Tracking",
      description: "Detailed analytics and achievement tracking",
      color: "from-orange-500 to-amber-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  LearnAssist Pro
                </h1>
                <p className="text-xs text-gray-500">AI Learning Platform</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-indigo-600 font-medium">How it Works</a>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={onSignIn}
                className="text-gray-700 hover:text-indigo-700 font-medium px-4 py-2"
              >
                Sign In
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transition-all hover:scale-105 flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI-Powered Learning Platform</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Learn Smarter,{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Not Harder
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mt-6 mb-8 max-w-2xl">
                Transform your learning experience with AI-powered tools that create personalized study materials, 
                track your progress, and accelerate your knowledge acquisition.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-medium hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Begin Your Journey</span>
                  <Rocket className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Brain, title: "Smart Quizzes", color: "bg-blue-100 text-blue-600" },
                    { icon: BookOpen, title: "PDF Analysis", color: "bg-purple-100 text-purple-600" },
                    { icon: TrendingUp, title: "Progress", color: "bg-green-100 text-green-600" },
                    { icon: Award, title: "Achievements", color: "bg-orange-100 text-orange-600" }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gray-50 p-4 rounded-xl hover:shadow-md transition-shadow">
                      <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mb-3`}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Powerful Features</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Accelerate Learning
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From document analysis to personalized courses, we provide all tools for effective learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all hover:scale-105 cursor-pointer ${
                    activeFeature === idx ? 'ring-2 ring-indigo-500' : ''
                  }`}
                  onClick={() => setActiveFeature(idx)}
                >
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple,{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Effective Process
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get started in minutes and see immediate results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Upload & Analyze",
                description: "Upload your study materials or choose from our library",
                icon: UploadIcon
              },
              {
                step: "02",
                title: "AI Processing",
                description: "Our AI generates summaries, quizzes, and learning paths",
                icon: Brain
              },
              {
                step: "03",
                title: "Learn & Track",
                description: "Study with personalized materials and track progress",
                icon: Target
              }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-6 top-12 w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {step.step}
                </div>
                <div className="bg-gray-50 rounded-2xl p-8 ml-12">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-6">
                    <step.icon className="w-7 h-7 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">LearnAssist Pro</h3>
                <p className="text-gray-400 text-sm">AI Learning Platform</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-md mx-auto mb-8">
              Empowering learners with AI-powered education tools.
            </p>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} LearnAssist Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Helper component for Upload icon
const UploadIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

export default ProfessionalLanding;