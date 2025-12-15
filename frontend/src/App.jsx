import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Menu, X, Home, Award, FileText, Trophy, Calendar, Users, TrendingUp, LogOut, CheckCircle, Flame, Target, Sparkles, ArrowUp } from 'lucide-react';
import Login from "./Login";

// Mock Data
const mockData = {
  student: {
    name: "Arjun Sharma",
    role: "Student",
    department: "Computer Science",
    hostel: "Kalam Hall",
    todayCommute: "Walk",
    co2SavedToday: 2.4,
    pointsToday: 10,
    totalPoints: 245,
    streak: 7,
    verified: true,
    weeklyData: [
      { day: 'Mon', co2: 2.4, points: 10 },
      { day: 'Tue', co2: 2.4, points: 10 },
      { day: 'Wed', co2: 0, points: 0 },
      { day: 'Thu', co2: 2.4, points: 10 },
      { day: 'Fri', co2: 2.4, points: 10 },
      { day: 'Sat', co2: 2.4, points: 10 },
      { day: 'Sun', co2: 2.4, points: 10 }
    ],
    monthlyData: [
      { week: 'Week 1', co2: 14.4 },
      { week: 'Week 2', co2: 16.8 },
      { week: 'Week 3', co2: 12.0 },
      { week: 'Week 4', co2: 19.2 }
    ],
    rewards: [
      { id: 1, name: "Eco Warrior Badge", points: 100, earned: true },
      { id: 2, name: "Green Champion", points: 200, earned: true },
      { id: 3, name: "Climate Hero", points: 500, earned: false }
    ],
    challenges: [
      { id: 1, name: "Walk Week Challenge", participants: 234, status: "active", progress: 60 },
      { id: 2, name: "Zero Carbon Month", participants: 156, status: "active", progress: 30 },
      { id: 3, name: "Department Green Sprint", participants: 89, status: "completed", progress: 100 }
    ]
  },
  admin: {
    totalUsers: 2847,
    totalCO2Saved: 34560,
    gateData: [
      { name: 'Walk Gate', value: 1847, color: '#10b981' },
      { name: 'Cycle Gate', value: 623, color: '#3b82f6' },
      { name: 'Car Gate', value: 377, color: '#ef4444' }
    ],
    monthlyTrend: [
      { month: 'Jan', users: 2100, co2: 28000 },
      { month: 'Feb', users: 2300, co2: 30500 },
      { month: 'Mar', users: 2500, co2: 32000 },
      { month: 'Apr', users: 2847, co2: 34560 }
    ],
    insights: [
      "Walking gate usage increased by 23% this month",
      "Engineering department leads in sustainability with 45% walk rate",
      "Weekend car usage decreased by 18% compared to last month",
      "Kalam Hall has the highest participation in green challenges"
    ]
  },
  leaderboard: {
    overall: [
      { rank: 1, name: "Priya Mehta", points: 892, co2: 89.2 },
      { rank: 2, name: "Rahul Verma", points: 845, co2: 84.5 },
      { rank: 3, name: "Sneha Patel", points: 823, co2: 82.3 },
      { rank: 4, name: "Arjun Sharma", points: 245, co2: 24.5 },
      { rank: 5, name: "Kavita Singh", points: 198, co2: 19.8 }
    ],
    department: [
      { rank: 1, name: "Computer Science", points: 12450, members: 234 },
      { rank: 2, name: "Mechanical Engg", points: 11230, members: 198 },
      { rank: 3, name: "Civil Engineering", points: 10890, members: 187 }
    ],
    hostel: [
      { rank: 1, name: "Kalam Hall", points: 8970, members: 156 },
      { rank: 2, name: "Gandhi Hall", points: 8230, members: 142 },
      { rank: 3, name: "Nehru Hall", points: 7890, members: 134 }
    ]
  }
};

// Animated Background Component with Parallax
const AnimatedBackground = ({ scrollY = 0 }) => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradient mesh background */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(circle at ${20 + scrollY * 0.02}% ${30 + scrollY * 0.03}%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
            radial-gradient(circle at ${80 - scrollY * 0.015}% ${70 - scrollY * 0.025}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at ${50 + scrollY * 0.01}% ${50 + scrollY * 0.02}%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)
          `,
          transform: `translateY(${scrollY * 0.3}px)`
        }}
      />
      
      {/* Floating orbs */}
      <div 
        className="absolute w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"
        style={{
          top: `${20 + scrollY * 0.1}px`,
          left: `${10}%`,
          transform: `translateY(${scrollY * 0.2}px) scale(${1 + scrollY * 0.0001})`
        }}
      />
      <div 
        className="absolute w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"
        style={{
          top: `${40 - scrollY * 0.08}%`,
          right: `${10}%`,
          transform: `translateY(${-scrollY * 0.15}px) scale(${1 + scrollY * 0.0001})`
        }}
      />
      <div 
        className="absolute w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"
        style={{
          bottom: `${-8}%`,
          left: `${50}%`,
          transform: `translateY(${scrollY * 0.25}px) scale(${1 + scrollY * 0.0001})`
        }}
      />
      
      {/* Grid pattern that fades in on scroll */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: `translateY(${scrollY * 0.1}px)`,
          opacity: Math.min(scrollY * 0.001, 0.08)
        }}
      />
      
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

// // Login Screen Component
// const LoginScreen = ({ onLogin }) => {
//   const [selectedRole, setSelectedRole] = useState('student');
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
//       <AnimatedBackground />
      
//       {/* Cursor glow effect */}
//       <div 
//         className="fixed w-96 h-96 rounded-full pointer-events-none transition-all duration-300 ease-out"
//         style={{
//           left: mousePosition.x - 192,
//           top: mousePosition.y - 192,
//           background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
//           transform: 'translate3d(0, 0, 0)'
//         }}
//       />

//       <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 max-w-md w-full transform hover:scale-[1.02] transition-all duration-500 border border-emerald-100">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl mb-4 shadow-lg transform hover:rotate-12 transition-transform duration-300">
//             <div className="text-4xl">🌱</div>
//           </div>
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-2 animate-fade-in">
//             GreenGate
//           </h1>
//           <p className="text-gray-600 font-medium">Campus Sustainability Platform</p>
//         </div>

//         <div className="space-y-4 mb-6">
//           <div
//             onClick={() => setSelectedRole('student')}
//             className={`group p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
//               selectedRole === 'student'
//                 ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100 shadow-lg'
//                 : 'border-gray-200 hover:border-emerald-300 bg-white'
//             }`}
//           >
//             <div className="flex items-center">
//               <div className={`p-3 rounded-xl transition-all duration-300 ${
//                 selectedRole === 'student' ? 'bg-emerald-500' : 'bg-gray-100 group-hover:bg-emerald-100'
//               }`}>
//                 <Users className={`w-6 h-6 transition-colors ${
//                   selectedRole === 'student' ? 'text-white' : 'text-emerald-600'
//                 }`} />
//               </div>
//               <div className="ml-4">
//                 <div className="font-bold text-gray-900 text-lg">Student / Teacher</div>
//                 <div className="text-sm text-gray-600">Track your sustainability</div>
//               </div>
//             </div>
//           </div>

//           <div
//             onClick={() => setSelectedRole('admin')}
//             className={`group p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
//               selectedRole === 'admin'
//                 ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100 shadow-lg'
//                 : 'border-gray-200 hover:border-emerald-300 bg-white'
//             }`}
//           >
//             <div className="flex items-center">
//               <div className={`p-3 rounded-xl transition-all duration-300 ${
//                 selectedRole === 'admin' ? 'bg-emerald-500' : 'bg-gray-100 group-hover:bg-emerald-100'
//               }`}>
//                 <TrendingUp className={`w-6 h-6 transition-colors ${
//                   selectedRole === 'admin' ? 'text-white' : 'text-emerald-600'
//                 }`} />
//               </div>
//               <div className="ml-4">
//                 <div className="font-bold text-gray-900 text-lg">Admin</div>
//                 <div className="text-sm text-gray-600">Manage platform and insights</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <button
//           onClick={() => onLogin(selectedRole)}
//           className="group w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden"
//         >
//           <span className="relative z-10 flex items-center justify-center">
//             Login
//             <ArrowUp className="ml-2 w-5 h-5 rotate-90 group-hover:translate-x-1 transition-transform" />
//           </span>
//           <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
//         </button>
//       </div>
//     </div>
//   );
// };

// Sidebar Component with Animations
const Sidebar = ({ role, activeTab, setActiveTab, onLogout, isMobileOpen, setIsMobileOpen }) => {
  const studentTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'rewards', label: 'Rewards', icon: Award },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'activities', label: 'Activities', icon: Calendar }
  ];

  const adminTabs = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'activities', label: 'Manage Activities', icon: Calendar }
  ];

  const tabs = role === 'admin' ? adminTabs : studentTabs;

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white/80 backdrop-blur-xl border-r border-gray-200/50 w-64 flex flex-col z-50 transform transition-all duration-500 ease-out shadow-2xl ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="text-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">🌱</div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                GreenGate
              </span>
            </div>
            <button 
              onClick={() => setIsMobileOpen(false)} 
              className="lg:hidden hover:bg-gray-100 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMobileOpen(false);
              }}
              className={`group w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:shadow-md'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <tab.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                activeTab === tab.id ? 'animate-pulse' : ''
              }`} />
              <span className="font-semibold">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200/50">
          <button
            onClick={onLogout}
            className="group w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="font-semibold">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

// Enhanced Stat Card with Animations
const StatCard = ({ title, value, subtitle, icon: Icon, color = 'emerald', badge, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const colorClasses = {
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', gradient: 'from-emerald-400 to-emerald-600' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-700', gradient: 'from-blue-400 to-blue-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-700', gradient: 'from-purple-400 to-purple-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-700', gradient: 'from-orange-400 to-orange-600' }
  };

  return (
    <div 
      className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color].gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${colorClasses[color].bg} ${colorClasses[color].text} transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
            <Icon className="w-6 h-6" />
          </div>
          {badge && (
            <span className="flex items-center space-x-1 bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold animate-pulse">
              <CheckCircle className="w-3 h-3" />
              <span>{badge}</span>
            </span>
          )}
        </div>
        <h3 className="text-gray-600 text-sm font-semibold mb-1 uppercase tracking-wide">{title}</h3>
        <p className="text-3xl font-bold text-gray-900 mb-1 transform group-hover:scale-105 transition-transform">{value}</p>
        {subtitle && <p className="text-sm text-gray-500 font-medium">{subtitle}</p>}
      </div>
      
      {isHovered && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 animate-shimmer"></div>
      )}
    </div>
  );
};

// Student Home Component
const StudentHome = ({ data }) => (
  <div className="space-y-6 animate-fade-in">
    <div className="transform hover:scale-[1.01] transition-transform duration-300">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
        Welcome back, {data.name}
      </h1>
      <p className="text-gray-600 font-medium flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-emerald-500" />
        {data.department} • {data.hostel}
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Today's Commute"
        value={data.todayCommute}
        subtitle="Gate verified entry"
        icon={CheckCircle}
        color="emerald"
        badge="Verified"
        delay={0}
      />
      <StatCard
        title="CO₂ Saved Today"
        value={`${data.co2SavedToday} kg`}
        subtitle="vs driving alone"
        icon={TrendingUp}
        color="blue"
        delay={100}
      />
      <StatCard
        title="Points Earned Today"
        value={data.pointsToday}
        subtitle={`Total: ${data.totalPoints} points`}
        icon={Award}
        color="purple"
        delay={200}
      />
      <StatCard
        title="Current Streak"
        value={`${data.streak} days`}
        subtitle="Keep it up!"
        icon={Flame}
        color="orange"
        delay={300}
      />
    </div>

    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-emerald-600" />
        Weekly Progress
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data.weeklyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)', 
              border: '1px solid #e5e7eb', 
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
            }}
          />
          <Line type="monotone" dataKey="co2" stroke="#10b981" strokeWidth={3} name="CO₂ Saved (kg)" dot={{ r: 4 }} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="points" stroke="#3b82f6" strokeWidth={3} name="Points" dot={{ r: 4 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Rewards Component
const Rewards = ({ data }) => (
  <div className="space-y-6 animate-fade-in">
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
        Incentives & Rewards
      </h1>
      <p className="text-gray-600 font-medium">Track your achievements and unlock rewards</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Total Points"
        value={data.totalPoints}
        subtitle="All-time earnings"
        icon={Award}
        color="purple"
        delay={0}
      />
      <StatCard
        title="Rewards Earned"
        value={data.rewards.filter(r => r.earned).length}
        subtitle={`of ${data.rewards.length} total`}
        icon={Trophy}
        color="emerald"
        delay={100}
      />
      <StatCard
        title="Current Streak"
        value={`${data.streak} days`}
        subtitle="Personal best!"
        icon={Flame}
        color="orange"
        delay={200}
      />
    </div>

    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Rewards</h2>
      <div className="space-y-4">
        {data.rewards.map((reward, index) => (
          <div
            key={reward.id}
            className={`group p-6 rounded-2xl border-2 transition-all duration-500 transform hover:scale-105 hover:shadow-xl cursor-pointer ${
              reward.earned
                ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100'
                : 'border-gray-200 bg-gradient-to-br from-gray-50 to-white hover:border-emerald-300'
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 ${
                  reward.earned ? 'bg-emerald-200 shadow-lg' : 'bg-gray-200'
                }`}>
                  {reward.earned ? '🏆' : '🔒'}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{reward.name}</h3>
                  <p className="text-sm text-gray-600 font-medium">{reward.points} points required</p>
                </div>
              </div>
              {reward.earned ? (
                <span className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg transform group-hover:scale-110 transition-transform">
                  Earned ✓
                </span>
              ) : (
                <span className="bg-gray-300 text-gray-700 px-6 py-2.5 rounded-xl font-bold text-sm">
                  Locked
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Reports Component
const Reports = ({ data }) => {
  const [timeframe, setTimeframe] = useState('weekly');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Reports & Analytics
          </h1>
          <p className="text-gray-600 font-medium">Track your environmental impact over time</p>
        </div>
        <div className="flex space-x-2 bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-gray-200/50 shadow-lg">
          {['weekly', 'monthly', 'yearly'].map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-5 py-2.5 rounded-lg font-bold transition-all duration-300 capitalize transform hover:scale-105 ${
                timeframe === tf
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                  : 'bg-transparent text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
          <h2 className="text-xl font-bold text-gray-900 mb-4">CO₂ Savings Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeframe === 'weekly' ? data.weeklyData : data.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={timeframe === 'weekly' ? 'day' : 'week'} stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="co2" fill="url(#colorGradient)" radius={[12, 12, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Metrics</h2>
          <div className="space-y-4">
            <div className="group p-5 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <div className="text-sm text-gray-600 mb-1 font-semibold">Total CO₂ Saved (This Month)</div>
              <div className="text-3xl font-bold text-gray-900">
                {data.monthlyData.reduce((sum, item) => sum + item.co2, 0).toFixed(1)} kg
              </div>
            </div>
            <div className="group p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <div className="text-sm text-gray-600 mb-1 font-semibold">Average Daily Savings</div>
              <div className="text-3xl font-bold text-gray-900">
                {(data.weeklyData.reduce((sum, item) => sum + item.co2, 0) / 7).toFixed(1)} kg
              </div>
            </div>
            <div className="group p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
              <div className="text-sm text-gray-600 mb-1 font-semibold">Trees Equivalent</div>
              <div className="text-3xl font-bold text-gray-900">
                {Math.round(data.monthlyData.reduce((sum, item) => sum + item.co2, 0) / 21)} 🌳
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Leaderboard Component
const Leaderboard = ({ data }) => {
  const [category, setCategory] = useState('overall');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-2">
          Leaderboard
        </h1>
        <p className="text-gray-600 font-medium">See how you rank among peers</p>
      </div>

      <div className="flex flex-wrap gap-2 bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-gray-200/50 shadow-lg">
        {['overall', 'department', 'hostel'].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2.5 rounded-lg font-bold transition-all duration-300 capitalize transform hover:scale-105 ${
              category === cat
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                : 'bg-transparent text-gray-700 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 overflow-hidden hover:shadow-2xl transition-all duration-500">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Points</th>
                {category === 'overall' && (
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">CO₂ Saved</th>
                )}
                {(category === 'department' || category === 'hostel') && (
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Members</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data[category].map((entry, index) => (
                <tr
                  key={entry.rank}
                  className={`hover:bg-gradient-to-r hover:from-emerald-50 hover:to-blue-50 transition-all duration-300 cursor-pointer ${
                    entry.rank === 4 ? 'bg-gradient-to-r from-emerald-50 to-emerald-100 font-semibold' : ''
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {entry.rank <= 3 ? (
                        <span className="text-3xl animate-bounce">{entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : '🥉'}</span>
                      ) : (
                        <span className="font-bold text-gray-700 text-lg">#{entry.rank}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-900">{entry.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-emerald-600 text-lg">{entry.points}</span>
                  </td>
                  {category === 'overall' && (
                    <td className="px-6 py-4">
                      <span className="text-gray-700 font-medium">{entry.co2} kg</span>
                    </td>
                  )}
                  {(category === 'department' || category === 'hostel') && (
                    <td className="px-6 py-4">
                      <span className="text-gray-700 font-medium">{entry.members}</span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Activities Component
const Activities = ({ data }) => (
  <div className="space-y-6 animate-fade-in">
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mb-2">
        Green Challenges
      </h1>
      <p className="text-gray-600 font-medium">Join activities and compete with your campus community</p>
    </div>

    <div className="grid grid-cols-1 gap-6">
      {data.challenges.map((challenge, index) => (
        <div 
          key={challenge.id} 
          className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-2xl font-bold text-gray-900">{challenge.name}</h3>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                  challenge.status === 'active'
                    ? 'bg-gradient-to-r from-emerald-400 to-emerald-600 text-white animate-pulse'
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {challenge.status}
                </span>
              </div>
              <p className="text-gray-600 font-medium flex items-center gap-2">
                <Users className="w-4 h-4" />
                {challenge.participants} participants
              </p>
            </div>
            <button className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-110 ${
              challenge.status === 'active'
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-700 cursor-not-allowed'
            }`}>
              {challenge.status === 'active' ? 'Join Challenge' : 'Completed ✓'}
            </button>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-3 font-semibold">
              <span>Your Progress</span>
              <span className="text-emerald-600 text-lg">{challenge.progress}%</span>
            </div>
            <div className="relative w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 rounded-full transition-all duration-1000 ease-out shadow-lg"
                style={{ width: `${challenge.progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Admin Overview Component
const AdminOverview = ({ data }) => (
  <div className="space-y-6 animate-fade-in">
    <div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
        Admin Dashboard
      </h1>
      <p className="text-gray-600 font-medium">Overview of platform metrics and insights</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Total Users"
        value={data.totalUsers.toLocaleString()}
        subtitle="Active campus members"
        icon={Users}
        color="blue"
        delay={0}
      />
      <StatCard
        title="Total CO₂ Saved"
        value={`${(data.totalCO2Saved / 1000).toFixed(1)}t`}
        subtitle="This semester"
        icon={TrendingUp}
        color="emerald"
        delay={100}
      />
      <StatCard
        title="Green Rate"
        value="65%"
        subtitle="Walk/cycle vs car"
        icon={Target}
        color="purple"
        delay={200}
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Gate-wise Usage</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data.gateData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={entry => `${entry.name}: ${entry.value}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.gateData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.monthlyTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis yAxisId="left" stroke="#6b7280" />
            <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
            <Tooltip
              contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #e5e7eb', borderRadius: '12px' }}
            />
            <Line yAxisId="left" type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} name="Users" />
            <Line yAxisId="right" type="monotone" dataKey="co2" stroke="#10b981" strokeWidth={3} name="CO₂ (kg)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-500">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-purple-600" />
        AI-Generated Insights
      </h2>
      <div className="space-y-3">
        {data.insights.map((insight, index) => (
          <div 
            key={index} 
            className="group flex items-start space-x-3 p-5 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform">
              {index + 1}
            </div>
            <p className="text-gray-700 flex-1 font-medium">{insight}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Admin Activities Component
const AdminActivities = ({ data }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Manage Activities
          </h1>
          <p className="text-gray-600 font-medium">Create and oversee green challenges</p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="group bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
        >
          {showCreateForm ? '✕ Cancel' : '+ Create Challenge'}
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 shadow-xl animate-fade-in">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Create New Challenge</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Challenge Name</label>
              <input
                type="text"
                placeholder="e.g., Campus Green Week"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
              <textarea
                placeholder="Describe the challenge..."
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300"
                />
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Create Challenge
            </button>
          </div>
        </div>
      )}

      <Activities data={data} />
    </div>
  );
};

// Main App Component
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = (e) => {
      const scrollContainer = e.target;
      setScrollY(scrollContainer.scrollTop);
    };

    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.addEventListener('scroll', handleScroll);
      return () => mainContent.removeEventListener('scroll', handleScroll);
    }
  }, [isLoggedIn]);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setActiveTab(role === 'admin' ? 'overview' : 'home');
  };

  const handleLogout = () => {
  localStorage.removeItem("token");
  setIsLoggedIn(false);
  setUserRole(null);
  setActiveTab("home");
  setScrollY(0);
};


  if (!isLoggedIn) {
  return <Login onLogin={(role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setActiveTab(role === "admin" ? "overview" : "home");
  }} />;
}




  const renderContent = () => {
    if (userRole === 'admin') {
      switch (activeTab) {
        case 'overview':
          return <AdminOverview data={mockData.admin} />;
        case 'analytics':
          return <AdminOverview data={mockData.admin} />;
        case 'leaderboard':
          return <Leaderboard data={mockData.leaderboard} />;
        case 'activities':
          return <AdminActivities data={mockData.student} />;
        default:
          return <AdminOverview data={mockData.admin} />;
      }
    } else {
      switch (activeTab) {
        case 'home':
          return <StudentHome data={mockData.student} />;
        case 'rewards':
          return <Rewards data={mockData.student} />;
        case 'reports':
          return <Reports data={mockData.student} />;
        case 'leaderboard':
          return <Leaderboard data={mockData.leaderboard} />;
        case 'activities':
          return <Activities data={mockData.student} />;
        default:
          return <StudentHome data={mockData.student} />;
      }
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden relative">
      <AnimatedBackground scrollY={scrollY} />
      
      <Sidebar
        role={userRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div 
          className="lg:hidden bg-white/80 backdrop-blur-xl border-b border-gray-200/50 px-4 py-3 flex items-center justify-between shadow-lg transition-all duration-300"
          style={{
            boxShadow: scrollY > 20 ? '0 10px 30px rgba(0,0,0,0.1)' : '0 1px 3px rgba(0,0,0,0.05)'
          }}
        >
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="hover:bg-gray-100 p-2 rounded-lg transition-all duration-300 transform hover:scale-110"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="text-xl">🌱</div>
            <span className="font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">GreenGate</span>
          </div>
          <div className="w-6" />
        </div>

        <main id="main-content" className="flex-1 overflow-y-auto scroll-smooth">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div 
              style={{
                transform: `translateY(${Math.min(scrollY * 0.3, 50)}px)`,
                opacity: Math.max(1 - scrollY * 0.002, 0.3),
                transition: 'transform 0.1s ease-out, opacity 0.1s ease-out'
              }}
            >
              {renderContent()}
            </div>
          </div>
          
          {/* Scroll indicator */}
          {scrollY < 100 && (
            <div 
              className="fixed bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce pointer-events-none"
              style={{
                opacity: Math.max(1 - scrollY * 0.02, 0)
              }}
            >
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-gray-200/50">
                <div className="text-sm text-gray-600 font-medium flex items-center gap-2">
                  Scroll to explore
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        /* Smooth scrolling */
        #main-content {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        #main-content::-webkit-scrollbar {
          width: 8px;
        }
        
        #main-content::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
        #main-content::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #10b981, #3b82f6);
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        
        #main-content::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #059669, #2563eb);
        }
      `}</style>
    </div>
  );
};

export default App;