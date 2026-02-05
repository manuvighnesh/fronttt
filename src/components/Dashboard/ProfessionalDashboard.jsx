// // UPDATED ProfessionalDashboard.jsx - Fixed version
// import React, { useState, useEffect } from 'react';
// import ProfessionalSidebar from '../Layout/ProfessionalSidebar';
// import ProfessionalHeader from '../Layout/ProfessionalHeader';
// import CourseRecommendations from '../CourseRecommendation/CourseRecommendations';
// import { api } from '../../services/api';
// import LoadingSpinner from '../Common/LoadingSpinner';
// import {
//   TrendingUp,
//   Clock,
//   Target,
//   BookOpen,
//   Award,
//   BarChart3,
//   Calendar,
//   ChevronRight,
//   Sparkles,
//   Brain,
//   FileText,
//   CheckCircle,
//   Star,
//   Zap,
//   Rocket,
//   Compass
// } from 'lucide-react';

// const ProfessionalDashboard = ({ 
//   user, 
//   onLogout, 
//   onViewChange,
//   onProfileClick,
//   initialView = 'dashboard',
//   onProfileUpdate 
// }) => {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [dashboardData, setDashboardData] = useState(null);
//   const [activeView, setActiveView] = useState(initialView);
//   const [enrolledCourses, setEnrolledCourses] = useState([]);
//   const [userStats, setUserStats] = useState({
//     points: 0,
//     streak_days: 0,
//     level: 'Beginner'
//   });

//   useEffect(() => {
//     loadDashboardData();
//     loadUserStats();
//     loadEnrolledCourses();
//   }, [user?.id]);

//   const loadDashboardData = async () => {
//     setLoading(true);
//     try {
//       if (user?.id) {
//         const data = await api.getDashboardData(user.id);
//         setDashboardData(data);
//       }
//     } catch (error) {
//       console.error('Error loading dashboard:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadUserStats = async () => {
//     try {
//       if (user?.id) {
//         // Get user profile for real stats
//         const profileData = await api.getUserProfile(user.id);
//         if (profileData.success) {
//           setUserStats({
//             points: user.points || 0,
//             streak_days: user.streak_days || 0,
//             level: user.experience_level?.charAt(0).toUpperCase() + 
//                    user.experience_level?.slice(1) || 'Beginner'
//           });
//         }
//       }
//     } catch (error) {
//       console.error('Error loading user stats:', error);
//     }
//   };

//   const loadEnrolledCourses = async () => {
//     try {
//       if (user?.id) {
//         const coursesData = await api.getUserCourses(user.id);
//         if (coursesData.success && coursesData.enrolled_courses) {
//           setEnrolledCourses(coursesData.enrolled_courses);
//         }
//       }
//     } catch (error) {
//       console.error('Error loading enrolled courses:', error);
//     }
//   };

//   const handleViewChange = (view) => {
//     setActiveView(view);
//     if (onViewChange) {
//       onViewChange(view);
//     }
//   };

//   const StatCard = ({ icon: Icon, title, value, subtitle, trend, color }) => (
//     <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
//       <div className="flex items-center justify-between mb-4">
//         <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
//           <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
//         </div>
//         {trend && (
//           <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
//             {trend > 0 ? '↗' : '↘'} {Math.abs(trend)}%
//           </span>
//         )}
//       </div>
//       <div>
//         <p className="text-2xl font-bold text-gray-900">{value}</p>
//         <p className="text-sm text-gray-600 mt-1">{title}</p>
//         {subtitle && (
//           <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
//         )}
//       </div>
//     </div>
//   );

//   const QuickActionCard = ({ icon: Icon, title, description, color, onClick }) => (
//     <button
//       onClick={onClick}
//       className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-all hover:border-indigo-300 text-left group"
//     >
//       <div className="flex items-start justify-between mb-4">
//         <div className={`p-3 rounded-lg ${color} group-hover:scale-110 transition-transform`}>
//           <Icon className="w-6 h-6 text-white" />
//         </div>
//         <ChevronRight className="text-gray-400 group-hover:text-indigo-600" size={20} />
//       </div>
//       <div>
//         <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
//         <p className="text-sm text-gray-600">{description}</p>
//       </div>
//     </button>
//   );

//   const EnrolledCourseCard = ({ course }) => (
//     <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex-1 min-w-0">
//           <h4 className="font-bold text-gray-900 text-lg mb-1 truncate">{course.title}</h4>
//           <div className="flex items-center text-gray-600 text-sm mb-2">
//             <span className="truncate">{course.university || "Various Universities"}</span>
//           </div>
//         </div>
//         <div className="flex items-center space-x-2">
//           {course.rating && (
//             <div className="flex items-center bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm">
//               <span className="font-bold">{course.rating.toFixed(1)}</span>
//             </div>
//           )}
//           {course.progress >= 100 ? (
//             <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
//               Completed
//             </span>
//           ) : (
//             <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
//               {course.progress || 0}%
//             </span>
//           )}
//         </div>
//       </div>
      
//       <div className="mb-3">
//         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//           course.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
//           course.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
//           course.difficulty === 'Advanced' ? 'bg-red-100 text-red-800' :
//           'bg-gray-100 text-gray-800'
//         }`}>
//           {course.difficulty || 'All Levels'}
//         </span>
//       </div>
      
//       <p className="text-gray-700 text-sm mb-4 line-clamp-2">
//         {course.description || 'No description available.'}
//       </p>
      
//       <div className="flex justify-between items-center">
//         <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
//           <div 
//             className="bg-green-500 h-2 rounded-full"
//             style={{ width: `${course.progress || 0}%` }}
//           ></div>
//         </div>
//         <button 
//           onClick={() => window.open(course.url || '#', '_blank')}
//           className="text-indigo-600 hover:text-indigo-800 text-sm font-medium whitespace-nowrap"
//         >
//           Continue →
//         </button>
//       </div>
//     </div>
//   );

//   const renderDashboardView = () => (
//     <div className="space-y-8">
//       {/* Welcome Section */}
//       <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'Learner'}! 👋</h1>
//             <p className="text-indigo-100 mb-6">Ready to continue your learning journey?</p>
//             <div className="flex items-center space-x-4">
//               <div className="bg-white/20 px-4 py-2 rounded-lg">
//                 <span className="font-bold">{userStats.streak_days}</span> day streak
//               </div>
//               <div className="bg-white/20 px-4 py-2 rounded-lg">
//                 <span className="font-bold">{userStats.points}</span> points
//               </div>
//               <div className="bg-white/20 px-4 py-2 rounded-lg">
//                 Level: <span className="font-bold">{userStats.level}</span>
//               </div>
//             </div>
//           </div>
//           <div className="hidden lg:block">
//             <Rocket size={80} className="opacity-80" />
//           </div>
//         </div>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard
//           icon={BookOpen}
//           title="Active Courses"
//           value={enrolledCourses.length}
//           subtitle={`${enrolledCourses.filter(c => c.progress >= 100).length} completed`}
//           color="bg-blue-500"
//         />
//         <StatCard
//           icon={Clock}
//           title="Learning Hours"
//           value={dashboardData?.stats?.learning_hours || 0}
//           subtitle="This month"
//           color="bg-green-500"
//         />
//         <StatCard
//           icon={Target}
//           title="Avg. Score"
//           value={`${dashboardData?.stats?.average_score || 0}%`}
//           subtitle="Take quizzes to improve"
//           color="bg-purple-500"
//         />
//         <StatCard
//           icon={TrendingUp}
//           title="Progress Rate"
//           value={enrolledCourses.length > 0 ? 
//             `${Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%` : 
//             "0%"}
//           subtitle="Course completion"
//           color="bg-orange-500"
//         />
//       </div>

//       {/* Quick Actions */}
//       <div>
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           <QuickActionCard
//             icon={FileText}
//             title="PDF Learning"
//             description="Upload and analyze documents"
//             color="bg-blue-600"
//             onClick={() => handleViewChange('pdf-learning')}
//           />
//           <QuickActionCard
//             icon={Brain}
//             title="Topic Learning"
//             description="Explore any topic with AI"
//             color="bg-purple-600"
//             onClick={() => handleViewChange('topic-learning')}
//           />
//           <QuickActionCard
//             icon={BookOpen}
//             title="My Courses"
//             description="Continue your enrolled courses"
//             color="bg-green-600"
//             onClick={() => handleViewChange('courses')}
//           />
//           <QuickActionCard
//             icon={Compass}
//             title="Browse Courses"
//             description="Discover new learning opportunities"
//             color="bg-indigo-600"
//             onClick={() => handleViewChange('browse-courses')}
//           />
//         </div>
//       </div>

//       {/* Enrolled Courses Preview */}
//       {enrolledCourses.length > 0 && (
//         <div className="bg-white rounded-xl border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-900">Continue Learning</h2>
//               <p className="text-gray-600">Your enrolled courses</p>
//             </div>
//             <button 
//               onClick={() => handleViewChange('courses')}
//               className="text-indigo-600 hover:text-indigo-800 font-medium"
//             >
//               View All →
//             </button>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {enrolledCourses.slice(0, 3).map((course, idx) => (
//               <EnrolledCourseCard key={idx} course={course} />
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Recommended Courses */}
//       <div className="bg-white rounded-xl border border-gray-200 p-6">
//         <div className="flex items-center justify-between mb-6">
//           <div>
//             <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
//             <p className="text-gray-600">Based on your interests and learning history</p>
//           </div>
//           <button 
//             onClick={() => handleViewChange('browse-courses')}
//             className="text-indigo-600 hover:text-indigo-800 font-medium"
//           >
//             Browse all →
//           </button>
//         </div>
//         <CourseRecommendations user={user} />
//       </div>

//       {/* Recent Activity */}
//       {enrolledCourses.length > 0 && (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           <div className="bg-white rounded-xl border border-gray-200 p-6">
//             <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Progress</h3>
//             <div className="space-y-4">
//               {enrolledCourses.slice(0, 3).map((course, idx) => (
//                 <div key={idx} className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
//                   <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                     <BookOpen className="text-blue-600" size={24} />
//                   </div>
//                   <div className="ml-4 flex-1">
//                     <h4 className="font-medium text-gray-900">{course.title}</h4>
//                     <div className="flex items-center mt-1">
//                       <div className="flex-1 bg-gray-200 rounded-full h-2">
//                         <div 
//                           className="bg-green-500 h-2 rounded-full"
//                           style={{ width: `${course.progress || 0}%` }}
//                         ></div>
//                       </div>
//                       <span className="ml-3 text-sm font-medium">{course.progress || 0}%</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl border border-gray-200 p-6">
//             <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Stats</h3>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//                 <div className="flex items-center">
//                   <BookOpen className="text-blue-600 mr-2" size={18} />
//                   <span>Total Courses</span>
//                 </div>
//                 <span className="font-bold">{enrolledCourses.length}</span>
//               </div>
//               <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                 <div className="flex items-center">
//                   <CheckCircle className="text-green-600 mr-2" size={18} />
//                   <span>Completed</span>
//                 </div>
//                 <span className="font-bold">
//                   {enrolledCourses.filter(c => c.progress >= 100).length}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
//                 <div className="flex items-center">
//                   <Star className="text-purple-600 mr-2" size={18} />
//                   <span>Avg Progress</span>
//                 </div>
//                 <span className="font-bold">
//                   {enrolledCourses.length > 0 ? 
//                     `${Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%` : 
//                     "0%"}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );

//   const renderCoursesView = () => (
//     <div className="space-y-8">
//       <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold mb-2">My Learning Path</h1>
//             <p className="text-blue-100">Track and manage all your enrolled courses</p>
//           </div>
//           <BookOpen size={60} className="opacity-80" />
//         </div>
//       </div>

//       {enrolledCourses.length > 0 ? (
//         <div className="bg-white rounded-xl border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-2xl font-bold text-gray-900">Enrolled Courses</h2>
//               <p className="text-gray-600">{enrolledCourses.length} courses enrolled</p>
//             </div>
//             <button 
//               onClick={() => handleViewChange('browse-courses')}
//               className="text-indigo-600 hover:text-indigo-800 font-medium"
//             >
//               Browse More Courses →
//             </button>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {enrolledCourses.map((course, idx) => (
//               <EnrolledCourseCard key={idx} course={course} />
//             ))}
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
//           <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//           <h3 className="text-xl font-bold text-gray-900 mb-2">No Courses Enrolled</h3>
//           <p className="text-gray-600 mb-6">You haven't enrolled in any courses yet.</p>
//           <button
//             onClick={() => handleViewChange('browse-courses')}
//             className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium"
//           >
//             Browse Courses
//           </button>
//         </div>
//       )}
//     </div>
//   );

//   const renderProgressView = () => (
//     <div className="space-y-8">
//       <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-8 text-white">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold mb-2">Learning Analytics</h1>
//             <p className="text-green-100">Track your progress and achievements</p>
//           </div>
//           <TrendingUp size={60} className="opacity-80" />
//         </div>
//       </div>

//       {/* Progress Stats */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="bg-white rounded-xl border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Progress</h3>
//           <div className="space-y-4">
//             {enrolledCourses.length > 0 ? (
//               enrolledCourses.slice(0, 5).map((course, idx) => (
//                 <div key={idx}>
//                   <div className="flex justify-between mb-1">
//                     <span className="text-sm text-gray-700 truncate max-w-[150px]">{course.title}</span>
//                     <span className="text-sm font-medium">{course.progress || 0}%</span>
//                   </div>
//                   <div className="bg-gray-200 rounded-full h-2">
//                     <div 
//                       className="bg-green-500 h-2 rounded-full"
//                       style={{ width: `${course.progress || 0}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="text-gray-500 text-center py-4">No enrolled courses yet</p>
//             )}
//           </div>
//         </div>

//         <div className="bg-white rounded-xl border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Insights</h3>
//           <div className="space-y-4">
//             <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//               <div className="flex items-center">
//                 <BookOpen className="text-blue-600 mr-2" size={18} />
//                 <span>Courses Enrolled</span>
//               </div>
//               <span className="font-bold">{enrolledCourses.length}</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//               <div className="flex items-center">
//                 <CheckCircle className="text-green-600 mr-2" size={18} />
//                 <span>Completed Courses</span>
//               </div>
//               <span className="font-bold">
//                 {enrolledCourses.filter(c => c.progress >= 100).length}
//               </span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
//               <div className="flex items-center">
//                 <Star className="text-purple-600 mr-2" size={18} />
//                 <span>Average Progress</span>
//               </div>
//               <span className="font-bold">
//                 {enrolledCourses.length > 0 ? 
//                   `${Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%` : 
//                   "0%"}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-xl border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
//           <div className="space-y-3">
//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Points Earned</span>
//               <span className="font-bold">{userStats.points}</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Day Streak</span>
//               <span className="font-bold">{userStats.streak_days}</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Learning Level</span>
//               <span className="font-bold">{userStats.level}</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Active Quizzes</span>
//               <span className="font-bold">0</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   if (loading) {
//     return <LoadingSpinner message="Loading dashboard..." />;
//   }

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Professional Sidebar */}
//       <ProfessionalSidebar
//         user={user}
//         activeView={activeView}
//         onViewChange={handleViewChange}
//         onLogout={onLogout}
//         onProfileClick={onProfileClick}
//         collapsed={sidebarCollapsed}
//         onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
//       />

//       {/* Main Content */}
//       <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'} overflow-x-hidden`}>
//         {/* Professional Header */}
//         <ProfessionalHeader
//           user={user}
//           title={
//             activeView === 'dashboard' ? 'Dashboard' :
//             activeView === 'courses' ? 'My Courses' :
//             activeView === 'progress' ? 'Learning Progress' :
//             activeView === 'browse-courses' ? 'Browse Courses' :
//             activeView === 'achievements' ? 'Achievements' : 'Dashboard'
//           }
//           subtitle={
//             activeView === 'dashboard' ? 'Your learning overview' :
//             activeView === 'courses' ? 'Track and manage your courses' :
//             activeView === 'progress' ? 'Analytics and insights' :
//             activeView === 'browse-courses' ? 'Discover new learning opportunities' :
//             activeView === 'achievements' ? 'Badges and milestones' : ''
//           }
//           onProfileClick={onProfileClick}
//           onLogout={onLogout}
//         />

//         {/* Main Content Area */}
//         <main className="p-4 md:p-6">
//           {activeView === 'dashboard' && renderDashboardView()}
//           {activeView === 'courses' && renderCoursesView()}
//           {activeView === 'progress' && renderProgressView()}
//           {activeView === 'browse-courses' && (
//             <div className="text-center py-12">
//               <Compass size={80} className="text-indigo-500 mx-auto mb-4" />
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse Courses</h2>
//               <p className="text-gray-600 mb-6">Coming soon - Browse all available courses!</p>
//               <div className="bg-white rounded-xl border border-gray-200 p-8 max-w-md mx-auto">
//                 <p className="text-gray-500">Course browsing feature will be available soon</p>
//               </div>
//             </div>
//           )}
//           {activeView === 'achievements' && (
//             <div className="text-center py-12">
//               <Award size={80} className="text-yellow-500 mx-auto mb-4" />
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h2>
//               <p className="text-gray-600 mb-6">Track your badges and milestones!</p>
//               <div className="bg-white rounded-xl border border-gray-200 p-8 max-w-md mx-auto">
//                 <p className="text-gray-500">Complete courses and quizzes to earn achievements</p>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default ProfessionalDashboard;

// UPDATED ProfessionalDashboard.jsx - Fixed version with BrowseCourses component
import React, { useState, useEffect } from 'react';
import ProfessionalSidebar from '../Layout/ProfessionalSidebar';
import ProfessionalHeader from '../Layout/ProfessionalHeader';
import CourseRecommendations from '../CourseRecommendation/CourseRecommendations';
import BrowseCourses from '../CourseRecommendation/BrowseCourses'; // UPDATED IMPORT PATH
import { api } from '../../services/api';
import LoadingSpinner from '../Common/LoadingSpinner';
import {
  TrendingUp,
  Clock,
  Target,
  BookOpen,
  Award,
  BarChart3,
  Calendar,
  ChevronRight,
  Sparkles,
  Brain,
  FileText,
  CheckCircle,
  Star,
  Zap,
  Rocket,
  Compass
} from 'lucide-react';

const ProfessionalDashboard = ({ 
  user, 
  onLogout, 
  onViewChange,
  onProfileClick,
  initialView = 'dashboard',
  onProfileUpdate 
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [activeView, setActiveView] = useState(initialView);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [userStats, setUserStats] = useState({
    points: 0,
    streak_days: 0,
    level: 'Beginner'
  });

  useEffect(() => {
    loadDashboardData();
    loadUserStats();
    loadEnrolledCourses();
  }, [user?.id]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      if (user?.id) {
        const data = await api.getDashboardData(user.id);
        setDashboardData(data);
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserStats = async () => {
    try {
      if (user?.id) {
        // Get user profile for real stats
        const profileData = await api.getUserProfile(user.id);
        if (profileData.success) {
          setUserStats({
            points: user.points || 0,
            streak_days: user.streak_days || 0,
            level: user.experience_level?.charAt(0).toUpperCase() + 
                   user.experience_level?.slice(1) || 'Beginner'
          });
        }
      }
    } catch (error) {
      console.error('Error loading user stats:', error);
    }
  };

  const loadEnrolledCourses = async () => {
    try {
      if (user?.id) {
        const coursesData = await api.getUserCourses(user.id);
        if (coursesData.success && coursesData.enrolled_courses) {
          setEnrolledCourses(coursesData.enrolled_courses);
        }
      }
    } catch (error) {
      console.error('Error loading enrolled courses:', error);
    }
  };

  const handleViewChange = (view) => {
    setActiveView(view);
    if (onViewChange) {
      onViewChange(view);
    }
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, trend, color }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '↗' : '↘'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-600 mt-1">{title}</p>
        {subtitle && (
          <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
        )}
      </div>
    </div>
  );

  const QuickActionCard = ({ icon: Icon, title, description, color, onClick }) => (
    <button
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-all hover:border-indigo-300 text-left group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${color} group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <ChevronRight className="text-gray-400 group-hover:text-indigo-600" size={20} />
      </div>
      <div>
        <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </button>
  );

  const EnrolledCourseCard = ({ course }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-gray-900 text-lg mb-1 truncate">{course.title}</h4>
          <div className="flex items-center text-gray-600 text-sm mb-2">
            <span className="truncate">{course.university || "Various Universities"}</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {course.rating && (
            <div className="flex items-center bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm">
              <span className="font-bold">{course.rating.toFixed(1)}</span>
            </div>
          )}
          {course.progress >= 100 ? (
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
              Completed
            </span>
          ) : (
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
              {course.progress || 0}%
            </span>
          )}
        </div>
      </div>
      
      <div className="mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          course.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
          course.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
          course.difficulty === 'Advanced' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {course.difficulty || 'All Levels'}
        </span>
      </div>
      
      <p className="text-gray-700 text-sm mb-4 line-clamp-2">
        {course.description || 'No description available.'}
      </p>
      
      <div className="flex justify-between items-center">
        <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
          <div 
            className="bg-green-500 h-2 rounded-full"
            style={{ width: `${course.progress || 0}%` }}
          ></div>
        </div>
        <button 
          onClick={() => window.open(course.url || '#', '_blank')}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium whitespace-nowrap"
        >
          Continue →
        </button>
      </div>
    </div>
  );

  const renderDashboardView = () => (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'Learner'}! 👋</h1>
            <p className="text-indigo-100 mb-6">Ready to continue your learning journey?</p>
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <span className="font-bold">{userStats.streak_days}</span> day streak
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <span className="font-bold">{userStats.points}</span> points
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                Level: <span className="font-bold">{userStats.level}</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <Rocket size={80} className="opacity-80" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={BookOpen}
          title="Active Courses"
          value={enrolledCourses.length}
          subtitle={`${enrolledCourses.filter(c => c.progress >= 100).length} completed`}
          color="bg-blue-500"
        />
        <StatCard
          icon={Clock}
          title="Learning Hours"
          value={dashboardData?.stats?.learning_hours || 0}
          subtitle="This month"
          color="bg-green-500"
        />
        <StatCard
          icon={Target}
          title="Avg. Score"
          value={`${dashboardData?.stats?.average_score || 0}%`}
          subtitle="Take quizzes to improve"
          color="bg-purple-500"
        />
        <StatCard
          icon={TrendingUp}
          title="Progress Rate"
          value={enrolledCourses.length > 0 ? 
            `${Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%` : 
            "0%"}
          subtitle="Course completion"
          color="bg-orange-500"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <QuickActionCard
            icon={FileText}
            title="PDF Learning"
            description="Upload and analyze documents"
            color="bg-blue-600"
            onClick={() => handleViewChange('pdf-learning')}
          />
          <QuickActionCard
            icon={Brain}
            title="Topic Learning"
            description="Explore any topic with AI"
            color="bg-purple-600"
            onClick={() => handleViewChange('topic-learning')}
          />
          <QuickActionCard
            icon={BookOpen}
            title="My Courses"
            description="Continue your enrolled courses"
            color="bg-green-600"
            onClick={() => handleViewChange('courses')}
          />
          <QuickActionCard
            icon={Compass}
            title="Browse Courses"
            description="Discover new learning opportunities"
            color="bg-indigo-600"
            onClick={() => handleViewChange('browse-courses')}
          />
        </div>
      </div>

      {/* Enrolled Courses Preview */}
      {enrolledCourses.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Continue Learning</h2>
              <p className="text-gray-600">Your enrolled courses</p>
            </div>
            <button 
              onClick={() => handleViewChange('courses')}
              className="text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.slice(0, 3).map((course, idx) => (
              <EnrolledCourseCard key={idx} course={course} />
            ))}
          </div>
        </div>
      )}

      {/* Recommended Courses */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
            <p className="text-gray-600">Based on your interests and learning history</p>
          </div>
          <button 
            onClick={() => handleViewChange('browse-courses')}
            className="text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Browse all →
          </button>
        </div>
        <CourseRecommendations user={user} />
      </div>

      {/* Recent Activity */}
      {enrolledCourses.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Progress</h3>
            <div className="space-y-4">
              {enrolledCourses.slice(0, 3).map((course, idx) => (
                <div key={idx} className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="text-blue-600" size={24} />
                  </div>
                  <div className="ml-4 flex-1">
                    <h4 className="font-medium text-gray-900">{course.title}</h4>
                    <div className="flex items-center mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${course.progress || 0}%` }}
                        ></div>
                      </div>
                      <span className="ml-3 text-sm font-medium">{course.progress || 0}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <BookOpen className="text-blue-600 mr-2" size={18} />
                  <span>Total Courses</span>
                </div>
                <span className="font-bold">{enrolledCourses.length}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <CheckCircle className="text-green-600 mr-2" size={18} />
                  <span>Completed</span>
                </div>
                <span className="font-bold">
                  {enrolledCourses.filter(c => c.progress >= 100).length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center">
                  <Star className="text-purple-600 mr-2" size={18} />
                  <span>Avg Progress</span>
                </div>
                <span className="font-bold">
                  {enrolledCourses.length > 0 ? 
                    `${Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%` : 
                    "0%"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCoursesView = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Learning Path</h1>
            <p className="text-blue-100">Track and manage all your enrolled courses</p>
          </div>
          <BookOpen size={60} className="opacity-80" />
        </div>
      </div>

      {enrolledCourses.length > 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Enrolled Courses</h2>
              <p className="text-gray-600">{enrolledCourses.length} courses enrolled</p>
            </div>
            <button 
              onClick={() => handleViewChange('browse-courses')}
              className="text-indigo-600 hover:text-indigo-800 font-medium"
            >
              Browse More Courses →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course, idx) => (
              <EnrolledCourseCard key={idx} course={course} />
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Courses Enrolled</h3>
          <p className="text-gray-600 mb-6">You haven't enrolled in any courses yet.</p>
          <button
            onClick={() => handleViewChange('browse-courses')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium"
          >
            Browse Courses
          </button>
        </div>
      )}
    </div>
  );

  const renderProgressView = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Learning Analytics</h1>
            <p className="text-green-100">Track your progress and achievements</p>
          </div>
          <TrendingUp size={60} className="opacity-80" />
        </div>
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Progress</h3>
          <div className="space-y-4">
            {enrolledCourses.length > 0 ? (
              enrolledCourses.slice(0, 5).map((course, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-700 truncate max-w-[150px]">{course.title}</span>
                    <span className="text-sm font-medium">{course.progress || 0}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${course.progress || 0}%` }}
                    ></div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No enrolled courses yet</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Insights</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <BookOpen className="text-blue-600 mr-2" size={18} />
                <span>Courses Enrolled</span>
              </div>
              <span className="font-bold">{enrolledCourses.length}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="text-green-600 mr-2" size={18} />
                <span>Completed Courses</span>
              </div>
              <span className="font-bold">
                {enrolledCourses.filter(c => c.progress >= 100).length}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center">
                <Star className="text-purple-600 mr-2" size={18} />
                <span>Average Progress</span>
              </div>
              <span className="font-bold">
                {enrolledCourses.length > 0 ? 
                  `${Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%` : 
                  "0%"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Points Earned</span>
              <span className="font-bold">{userStats.points}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Day Streak</span>
              <span className="font-bold">{userStats.streak_days}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Learning Level</span>
              <span className="font-bold">{userStats.level}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Active Quizzes</span>
              <span className="font-bold">0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Updated renderBrowseCoursesView function
  const renderBrowseCoursesView = () => (
    <BrowseCourses 
      user={user} 
      onEnroll={(course) => {
        loadEnrolledCourses(); // Refresh enrolled courses after enrollment
        alert(`Successfully enrolled in "${course.title}"!`);
      }}
      onViewCourse={(course) => {
        if (course.url && course.url !== '#') {
          window.open(course.url, '_blank');
        }
      }}
    />
  );

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Professional Sidebar */}
      <ProfessionalSidebar
        user={user}
        activeView={activeView}
        onViewChange={handleViewChange}
        onLogout={onLogout}
        onProfileClick={onProfileClick}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'} overflow-x-hidden`}>
        {/* Professional Header */}
        <ProfessionalHeader
          user={user}
          title={
            activeView === 'dashboard' ? 'Dashboard' :
            activeView === 'courses' ? 'My Courses' :
            activeView === 'progress' ? 'Learning Progress' :
            activeView === 'browse-courses' ? 'Browse Courses' :
            activeView === 'achievements' ? 'Achievements' :
            activeView === 'pdf-learning' ? 'PDF Learning' :
            activeView === 'topic-learning' ? 'Topic Learning' : 'Dashboard'
          }
          subtitle={
            activeView === 'dashboard' ? 'Your learning overview' :
            activeView === 'courses' ? 'Track and manage your courses' :
            activeView === 'progress' ? 'Analytics and insights' :
            activeView === 'browse-courses' ? 'Discover new learning opportunities' :
            activeView === 'achievements' ? 'Badges and milestones' :
            activeView === 'pdf-learning' ? 'Upload and analyze documents' :
            activeView === 'topic-learning' ? 'Explore any topic with AI' : ''
          }
          onProfileClick={onProfileClick}
          onLogout={onLogout}
        />

        {/* Main Content Area */}
        <main className="p-4 md:p-6">
          {activeView === 'dashboard' && renderDashboardView()}
          {activeView === 'courses' && renderCoursesView()}
          {activeView === 'progress' && renderProgressView()}
          {activeView === 'browse-courses' && renderBrowseCoursesView()}
          {activeView === 'achievements' && (
            <div className="text-center py-12">
              <Award size={80} className="text-yellow-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h2>
              <p className="text-gray-600 mb-6">Track your badges and milestones!</p>
              <div className="bg-white rounded-xl border border-gray-200 p-8 max-w-md mx-auto">
                <p className="text-gray-500">Complete courses and quizzes to earn achievements</p>
              </div>
            </div>
          )}
          {activeView === 'pdf-learning' && (
            <div className="text-center py-12">
              <FileText size={80} className="text-blue-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">PDF Learning</h2>
              <p className="text-gray-600 mb-6">Upload and analyze documents with AI</p>
              <div className="bg-white rounded-xl border border-gray-200 p-8 max-w-md mx-auto">
                <p className="text-gray-500">Upload PDFs to extract insights and learn from documents</p>
              </div>
            </div>
          )}
          {activeView === 'topic-learning' && (
            <div className="text-center py-12">
              <Brain size={80} className="text-purple-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Topic Learning</h2>
              <p className="text-gray-600 mb-6">Explore any topic with AI-powered learning</p>
              <div className="bg-white rounded-xl border border-gray-200 p-8 max-w-md mx-auto">
                <p className="text-gray-500">Ask questions and learn about any topic with AI assistance</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProfessionalDashboard;