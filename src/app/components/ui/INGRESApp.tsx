'use client'

import React, { useState, useRef, useEffect } from 'react';
import { 
  Droplets, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  MapPin, 
  Calendar,
  BarChart3,
  Users,
  Database,
  ArrowRight,
  Sparkles,
  Menu,
  X,
  Home,
  MessageCircle,
  Map,
  Settings,
  Globe,
  Send,
  Mic,
  MicOff,
  Download,
  Copy,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'chart' | 'map' | 'data';
  data?: any;
}

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
}

const StatsCard = ({ title, value, change, changeType, icon }: StatsCardProps) => {
  const changeColor = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-blue-600'
  }[changeType];

  return (
    <div className="water-card p-6 hover:scale-105 transition-all duration-300 floating-animation">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white">
          {icon}
        </div>
        <div className={`text-sm font-medium ${changeColor}`}>
          {change}
        </div>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-gray-600 text-sm">{title}</p>
    </div>
  );
};

interface QuickActionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
}

const QuickAction = ({ title, description, icon, color, onClick }: QuickActionProps) => (
  <button
    onClick={onClick}
    className="water-card p-6 text-left hover:scale-105 transition-all duration-300 group"
  >
    <div className={`p-3 ${color} rounded-xl mb-4 w-fit`}>
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
      {title}
    </h3>
    <p className="text-gray-600 text-sm mb-3">{description}</p>
    <div className="flex items-center text-blue-600 text-sm font-medium">
      <span>Get Started</span>
      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
    </div>
  </button>
);

export default function INGRESApp() {
  const [currentView, setCurrentView] = useState<'home' | 'chat' | 'analytics' | 'maps' | 'settings'>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Chat state
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m INGRES AI, your groundwater assistant. Ask me about groundwater data, trends, or specific locations. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Homepage state
  const [animatedStats, setAnimatedStats] = useState({
    totalStates: 0,
    safeDistricts: 0,
    criticalAreas: 0,
    dataPoints: 0
  });

  const navigation = [
    { name: 'Home', key: 'home' as const, icon: Home, current: currentView === 'home' },
    { name: 'Chat Assistant', key: 'chat' as const, icon: MessageCircle, current: currentView === 'chat' },
    { name: 'Analytics', key: 'analytics' as const, icon: BarChart3, current: currentView === 'analytics' },
    { name: 'Maps', key: 'maps' as const, icon: Map, current: currentView === 'maps' },
    { name: 'Settings', key: 'settings' as const, icon: Settings, current: currentView === 'settings' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentView === 'home') {
      const targetStats = {
        totalStates: 28,
        safeDistricts: 432,
        criticalAreas: 156,
        dataPoints: 50000
      };

      const animateValue = (key: keyof typeof targetStats, target: number) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setAnimatedStats(prev => ({
            ...prev,
            [key]: Math.floor(current)
          }));
        }, 20);
      };

      setTimeout(() => {
        Object.entries(targetStats).forEach(([key, value]) => {
          animateValue(key as keyof typeof targetStats, value);
        });
      }, 500);
    }
  }, [currentView]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (currentView === 'chat') {
      scrollToBottom();
    }
  }, [messages, currentView]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      const responses = [
        {
          text: "Based on the latest INGRES data, here's what I found for your query. The groundwater levels in this region show interesting patterns.",
          type: 'text' as const
        },
        {
          text: "I've generated a comprehensive analysis for you. The data shows seasonal variations and long-term trends.",
          type: 'chart' as const,
          data: { chartType: 'trend', location: 'Sample District' }
        },
        {
          text: "Here's the groundwater status map for the requested area. You can see the different zones marked by colors.",
          type: 'map' as const,
          data: { mapType: 'status', coordinates: [28.6139, 77.2090] }
        }
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        type: randomResponse.type,
        data: randomResponse.data
      };

      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "What's the groundwater status in Maharashtra?",
    "Show me trends for the last 5 years",
    "Which districts are over-exploited?",
    "Rainfall impact on groundwater"
  ];

  const quickActions = [
    {
      title: "Ask AI Assistant",
      description: "Get instant answers about groundwater data from any location",
      icon: <Sparkles className="w-6 h-6 text-white" />,
      color: "bg-gradient-to-br from-purple-500 to-pink-500",
      onClick: () => setCurrentView('chat')
    },
    {
      title: "View Analytics",
      description: "Explore detailed charts and trends of groundwater levels",
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      color: "bg-gradient-to-br from-blue-500 to-indigo-500",
      onClick: () => setCurrentView('analytics')
    },
    {
      title: "Interactive Maps",
      description: "Visualize groundwater status across different regions",
      icon: <MapPin className="w-6 h-6 text-white" />,
      color: "bg-gradient-to-br from-green-500 to-teal-500",
      onClick: () => setCurrentView('maps')
    },
    {
      title: "Generate Reports",
      description: "Create custom reports for your research or planning needs",
      icon: <Database className="w-6 h-6 text-white" />,
      color: "bg-gradient-to-br from-orange-500 to-red-500",
      onClick: () => setCurrentView('analytics')
    }
  ];

  const recentUpdates = [
    { state: "Maharashtra", status: "Updated", time: "2 hours ago", type: "safe" },
    { state: "Punjab", status: "Alert", time: "4 hours ago", type: "critical" },
    { state: "Karnataka", status: "Updated", time: "6 hours ago", type: "neutral" },
    { state: "Rajasthan", status: "Alert", time: "8 hours ago", type: "critical" }
  ];

  const renderMessageContent = (message: Message) => {
    switch (message.type) {
      case 'chart':
        return (
          <div className="mt-4">
            <div className="chart-container">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Groundwater Trend Analysis</h3>
                <div className="flex space-x-2">
                  <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-blue-600" />
                  </button>
                  <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
              </div>
              <div className="h-64 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <p className="text-blue-600 font-medium">Interactive Chart Would Appear Here</p>
                  <p className="text-sm text-gray-500 mt-2">Groundwater levels over time</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'map':
        return (
          <div className="mt-4">
            <div className="map-container">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Groundwater Status Map</h3>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-2 text-xs">
                    <span className="status-safe">Safe</span>
                    <span className="status-semi-critical">Semi-Critical</span>
                    <span className="status-critical">Critical</span>
                  </div>
                  <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                    <MapPin className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
              </div>
              <div className="h-80 bg-gradient-to-br from-green-50 via-blue-50 to-red-50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <p className="text-blue-600 font-medium">Interactive Map Would Appear Here</p>
                  <p className="text-sm text-gray-500 mt-2">Groundwater status by district</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <p className="leading-relaxed">{message.text}</p>;
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="p-6 space-y-8">
            {/* Hero Section */}
            <div className="relative">
              <div className="water-card p-8 lg:p-12 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-blue-500/5"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-200/20 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
                      <Droplets className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  
                  <h1 className="heading-xl water-gradient-text mb-4">
                    Welcome to INGRES AI Assistant
                  </h1>
                  <p className="body-lg text-gray-600 max-w-3xl mx-auto mb-8">
                    Your intelligent companion for exploring India's groundwater resources. 
                    Get instant insights, visualizations, and data-driven answers in multiple languages.
                  </p>
                  
                  <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Live Data</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Last Updated: {currentTime.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>Multi-language Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="States & UTs Covered"
                value={animatedStats.totalStates.toString()}
                change="+2 this year"
                changeType="positive"
                icon={<MapPin className="w-6 h-6" />}
              />
              <StatsCard
                title="Safe Districts"
                value={animatedStats.safeDistricts.toString()}
                change="+12 improved"
                changeType="positive"
                icon={<CheckCircle className="w-6 h-6" />}
              />
              <StatsCard
                title="Critical Areas"
                value={animatedStats.criticalAreas.toString()}
                change="-8 this month"
                changeType="positive"
                icon={<AlertTriangle className="w-6 h-6" />}
              />
              <StatsCard
                title="Data Points"
                value={`${(animatedStats.dataPoints / 1000).toFixed(0)}K+`}
                change="Real-time"
                changeType="neutral"
                icon={<Database className="w-6 h-6" />}
              />
            </div>

            {/* Quick Actions */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading-lg text-gray-900">Quick Actions</h2>
                <div className="text-sm text-gray-500">Choose what you'd like to explore</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <QuickAction key={index} {...action} />
                ))}
              </div>
            </div>

            {/* Recent Updates & Trending */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="water-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">Recent Updates</h3>
                    <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recentUpdates.map((update, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-blue-50/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${
                            update.type === 'safe' ? 'bg-green-400' :
                            update.type === 'critical' ? 'bg-red-400' : 'bg-blue-400'
                          }`}></div>
                          <div>
                            <p className="font-medium text-gray-900">{update.state}</p>
                            <p className="text-sm text-gray-500">{update.status}</p>
                          </div>
                        </div>
                        <span className="text-sm text-gray-400">{update.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="water-card p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Trending Today</h3>
                <div className="space-y-4">
                  {[
                    "Punjab groundwater crisis",
                    "Monsoon impact 2024",
                    "Karnataka water levels",
                    "Delhi NCR status",
                    "Rajasthan aquifers"
                  ].map((search, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 hover:bg-blue-50/50 rounded-lg cursor-pointer transition-colors">
                      <div className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-xs font-bold">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 text-sm">{search}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="water-card p-8 text-center bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
              <TrendingUp className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Explore?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Start your journey with INGRES AI. Ask questions, explore data, and gain insights 
                that matter for sustainable water management.
              </p>
              <button 
                onClick={() => setCurrentView('chat')}
                className="water-button text-lg px-8 py-4 inline-flex items-center"
              >
                Start Chatting with AI
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        );

      case 'chat':
        return (
          <div className="p-6 h-full">
            <div className="flex flex-col h-[calc(100vh-12rem)] bg-white/50 backdrop-blur-sm rounded-2xl shadow-xl border border-blue-100">
              {/* Chat Header */}
              <div className="flex items-center justify-between p-6 border-b border-blue-100 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-t-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">AI</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">INGRES Assistant</h3>
                    <p className="text-sm text-blue-600">Online • Ready to help</p>
                  </div>
                </div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] ${
                        message.sender === 'user'
                          ? 'chat-bubble-user'
                          : 'chat-bubble-bot'
                      } px-6 py-4 relative group`}
                    >
                      {renderMessageContent(message)}
                      
                      {/* Message Actions */}
                      {message.sender === 'bot' && (
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="flex space-x-2">
                            <button className="p-1 hover:bg-blue-50 rounded transition-colors">
                              <ThumbsUp className="w-3 h-3 text-gray-400" />
                            </button>
                            <button className="p-1 hover:bg-blue-50 rounded transition-colors">
                              <ThumbsDown className="w-3 h-3 text-gray-400" />
                            </button>
                            <button className="p-1 hover:bg-blue-50 rounded transition-colors">
                              <Copy className="w-3 h-3 text-gray-400" />
                            </button>
                          </div>
                          <span className="text-xs text-gray-400">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Loading Indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-blue-100 rounded-t-2xl rounded-br-2xl px-6 py-4 shadow-sm">
                      <div className="typing-indicator">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <span className="ml-2 text-sm text-gray-500">AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Questions */}
              {messages.length <= 1 && (
                <div className="px-6 pb-4">
                  <p className="text-sm text-gray-600 mb-3">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInputText(question)}
                        className="px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors border border-blue-200"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-6 border-t border-blue-100 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-b-2xl">
                <div className="flex items-end space-x-3">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about groundwater data, trends, or specific locations..."
                      className="water-input pr-20"
                      disabled={isLoading}
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      <button
                        onClick={() => setIsRecording(!isRecording)}
                        className={`p-2 rounded-full transition-all duration-200 ${
                          isRecording
                            ? 'bg-red-500 text-white animate-pulse'
                            : 'hover:bg-blue-50 text-blue-600'
                        }`}
                      >
                        {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isLoading}
                    className={`water-button flex items-center space-x-2 ${
                      !inputText.trim() || isLoading
                        ? 'opacity-50 cursor-not-allowed transform-none'
                        : ''
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
                
                <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                  <span>Press Enter to send, Shift + Enter for new line</span>
                  <span>Powered by INGRES Database</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="p-6">
            <div className="water-card p-8 text-center">
              <BarChart3 className="w-24 h-24 text-blue-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Analytics Dashboard</h2>
              <p className="text-gray-600 mb-6">
                Comprehensive analytics and data visualization tools for groundwater monitoring.
              </p>
              <div className="text-blue-600 font-medium">Coming Soon...</div>
            </div>
          </div>
        );

      case 'maps':
        return (
          <div className="p-6">
            <div className="water-card p-8 text-center">
              <Map className="w-24 h-24 text-green-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Interactive Maps</h2>
              <p className="text-gray-600 mb-6">
                Explore groundwater status across India with our interactive mapping system.
              </p>
              <div className="text-green-600 font-medium">Coming Soon...</div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="p-6">
            <div className="water-card p-8 text-center">
              <Settings className="w-24 h-24 text-gray-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Settings</h2>
              <p className="text-gray-600 mb-6">
                Configure your preferences and system settings.
              </p>
              <div className="text-gray-600 font-medium">Coming Soon...</div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-blue-100 opacity-30 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-cyan-100 opacity-30 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-50 opacity-20 blur-3xl"></div>
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-blue-100 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0`}
           style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)' }}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-blue-100">
            <div style={{ background: 'rgba(59, 130, 246, 0.1)' }} className="rounded-2xl p-1">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                  <Droplets className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold water-gradient-text">INGRES AI</h1>
                  <p className="text-sm text-blue-600">Ground Water Assistant</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setCurrentView(item.key);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                  item.current
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-blue-100">
            <div className="water-card p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Globe className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium text-gray-700">Language</span>
              </div>
              <select className="w-full p-2 text-sm border border-blue-200 rounded-lg bg-white focus:border-blue-400 focus:outline-none">
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="te">తెలుగు</option>
                <option value="bn">বাংলা</option>
                <option value="ta">தமிழ்</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-72">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 border-b border-blue-100"
                style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <Menu className="w-6 h-6 text-gray-500" />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Ground Water Dashboard</h2>
                <p className="text-sm text-blue-600">Real-time data from INGRES database</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">System Online</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="relative min-h-[calc(100vh-80px)]">
          {renderView()}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0, 0, 0, 0.2)', backdropFilter: 'blur(4px)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
