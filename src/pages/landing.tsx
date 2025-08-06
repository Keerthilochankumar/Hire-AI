import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Button, 
  Card, 
  Row, 
  Col, 
  Timeline, 
  Avatar, 
  Rate, 
  Statistic, 
  Badge,
  Typography,
  Space,
  Divider,
  Dropdown,
  Menu
} from 'antd';
import {
  RobotOutlined,
  CalendarOutlined,
  DashboardOutlined,
  FileTextOutlined,
  TrophyOutlined,
  UserOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
  PlayCircleOutlined,

  ClockCircleOutlined,
  BarChartOutlined,
  MenuOutlined,

} from '@ant-design/icons';
import {  
  SignedIn, 
  SignedOut, 
  SignInButton, 
  SignUpButton, 
  UserButton, 
  useUser,
} from '@clerk/clerk-react';

const { Title, Paragraph, Text } = Typography;

// Authentication Components
const AuthButtons = () => {
  return (
    <Space size="middle">
      <SignedOut>
        <SignInButton mode="modal">
          <Button size="large" className="border-gray-300 hover:border-blue-500">
            Sign In
          </Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button type="primary" size="large" className="bg-blue-600 hover:bg-blue-700">
            Get Started
          </Button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton 
          appearance={{
            elements: {
              avatarBox: "w-10 h-10"
            }
          }}
          afterSignOutUrl="/"
        />
      </SignedIn>
    </Space>
  );
};

// Protected Dashboard Preview Component
const DashboardPreview = () => {
  const { user, isLoaded } = useUser();
  
  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <SignedIn>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-6 mt-8"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Avatar src={user?.imageUrl} size="large" />
          <div>
            <Text strong>Welcome back, {user?.firstName}!</Text>
            <br />
            <Text type="secondary">Ready for your next interview?</Text>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <Text strong className="block text-blue-600">5</Text>
            <Text type="secondary" className="text-sm">Pending Interviews</Text>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <Text strong className="block text-green-600">12</Text>
            <Text type="secondary" className="text-sm">Completed</Text>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <Text strong className="block text-purple-600">85%</Text>
            <Text type="secondary" className="text-sm">Success Rate</Text>
          </div>
        </div>
      </motion.div>
    </SignedIn>
  );
};

// Main Landing Page Component
const HireAILandingPage = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    {
      icon: <RobotOutlined className="text-4xl text-blue-600" />,
      title: "AI-Powered Interviews",
      description: "Advanced AI analyzes responses, body language, and communication skills in real-time",
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: <CalendarOutlined className="text-4xl text-green-600" />,
      title: "Smart Scheduling",
      description: "Automated scheduling system that works across time zones and integrates with calendars",
      color: "bg-green-50 border-green-200"
    },
    {
      icon: <DashboardOutlined className="text-4xl text-purple-600" />,
      title: "Personalized Dashboard",
      description: "Customized insights and analytics for each candidate and interviewer",
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: <FileTextOutlined className="text-4xl text-orange-600" />,
      title: "Detailed Reports",
      description: "Comprehensive performance reports with actionable feedback and recommendations",
      color: "bg-orange-50 border-orange-200"
    },
    {
      icon: <BarChartOutlined className="text-4xl text-red-600" />,
      title: "Progress Tracking",
      description: "Track improvement over time with detailed analytics and skill assessments",
      color: "bg-red-50 border-red-200"
    },
    {
      icon: <TrophyOutlined className="text-4xl text-yellow-600" />,
      title: "Performance Analytics",
      description: "Deep insights into candidate performance with benchmarking and scoring",
      color: "bg-yellow-50 border-yellow-200"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "HR Director, TechCorp",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b593?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      comment: "HireAI revolutionized our hiring process. We've reduced time-to-hire by 60% while improving candidate quality."
    },
    {
      name: "Michael Chen",
      role: "Talent Acquisition Lead, StartupXYZ",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      comment: "The AI analysis is incredibly accurate. It's like having an expert interviewer available 24/7."
    },
    {
      name: "Emily Rodriguez",
      role: "Recruitment Manager, GlobalTech",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      comment: "The personalized dashboards and detailed reports have transformed how we evaluate candidates."
    }
  ];

  const stats = [
    { title: "Interviews Conducted", value: 50000, suffix: "+" },
    { title: "Companies Trust Us", value: 500, suffix: "+" },
    { title: "Time Saved", value: 60, suffix: "%" },
    { title: "Accuracy Rate", value: 95, suffix: "%" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white shadow-sm sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <RobotOutlined className="text-3xl text-blue-600" />
              <Text className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                HireAI
              </Text>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition-colors">How It Works</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">Testimonials</a>
              <SignedIn>
                <a href="#dashboard" className="text-gray-700 hover:text-blue-600 transition-colors">Dashboard</a>
              </SignedIn>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">Pricing</a>
              <AuthButtons />
            </div>
            
            {/* Mobile Menu */}
            <div className="md:hidden">
              <Dropdown
                overlay={
                  <Menu>
                    <Menu.Item key="features">
                      <a href="#features">Features</a>
                    </Menu.Item>
                    <Menu.Item key="how-it-works">
                      <a href="#how-it-works">How It Works</a>
                    </Menu.Item>
                    <Menu.Item key="testimonials">
                      <a href="#testimonials">Testimonials</a>
                    </Menu.Item>
                    <SignedIn>
                      <Menu.Item key="dashboard">
                        <a href="#dashboard">Dashboard</a>
                      </Menu.Item>
                    </SignedIn>
                    <Menu.Item key="pricing">
                      <a href="#pricing">Pricing</a>
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu.Item key="auth">
                      <AuthButtons />
                    </Menu.Item>
                  </Menu>
                }
                trigger={['click']}
              >
                <Button icon={<MenuOutlined />} />
              </Dropdown>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <Row align="middle" gutter={[48, 48]}>
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Badge.Ribbon text="AI-Powered" color="blue">
                  <br/>
                  <Title level={1} className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                    Revolutionize Your{' '}
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Hiring Process
                    </span>
                  </Title>
                </Badge.Ribbon>
                
                <Paragraph className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Transform your recruitment with AI-powered interviews, smart scheduling, 
                  personalized dashboards, and comprehensive analytics. Hire better, faster.
                </Paragraph>

                <SignedOut>
                  <Space size="large" className="mb-8">
                    <SignUpButton mode="modal">
                      <Button 
                        type="primary" 
                        size="large" 
                        icon={<PlayCircleOutlined />}
                        className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg"
                      >
                        Start Free Trial
                      </Button>
                    </SignUpButton>
                    <Button 
                      size="large" 
                      icon={<ArrowRightOutlined />}
                      className="h-12 px-8 text-lg border-gray-300"
                    >
                      Watch Demo
                    </Button>
                  </Space>
                </SignedOut>

                <SignedIn>
                  <Space size="large" className="mb-8">
                    <Button 
                      type="primary" 
                      size="large" 
                      icon={<DashboardOutlined />}
                      className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg"
                      href="#dashboard"
                    >
                      Go to Dashboard
                    </Button>
                    <Button 
                      size="large" 
                      icon={<CalendarOutlined />}
                      className="h-12 px-8 text-lg border-gray-300"
                    >
                      Schedule Interview
                    </Button>
                  </Space>
                </SignedIn>

                <div className="flex items-center space-x-8">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <Avatar key={i} size="small" src={`https://images.unsplash.com/photo-${1472099645785 + i}?w=40&h=40&fit=crop&crop=face`} />
                    ))}
                  </div>
                  <Text className="text-gray-600">Join 500+ companies already using HireAI</Text>
                </div>
              </motion.div>
            </Col>

            <Col xs={24} lg={12}>
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl shadow-2xl p-8 border">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <Avatar size="large" icon={<UserOutlined />} className="bg-blue-600" />
                      <div>
                        <Text strong>AI Interview Session</Text>
                        <br />
                        <Text type="secondary">Software Engineer Position</Text>
                      </div>
                    </div>
                    <Badge status="processing" text="Live" />
                  </div>
                  
                  <Divider />
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Text>Communication Skills</Text>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full w-20"></div>
                        </div>
                        <Text strong className="text-green-600">85%</Text>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <Text>Technical Knowledge</Text>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full w-22"></div>
                        </div>
                        <Text strong className="text-blue-600">92%</Text>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <Text>Problem Solving</Text>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-500 h-2 rounded-full w-18"></div>
                        </div>
                        <Text strong className="text-purple-600">78%</Text>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-green-500 text-white p-3 rounded-full shadow-lg"
                >
                  <CheckCircleOutlined className="text-xl" />
                </motion.div>
                
                <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  className="absolute -bottom-4 -left-4 bg-blue-500 text-white p-3 rounded-full shadow-lg"
                >
                  <BarChartOutlined className="text-xl" />
                </motion.div>
              </motion.div>

              {/* Dashboard Preview for Signed In Users */}
              <DashboardPreview />
            </Col>
          </Row>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-10">
          <svg width="600" height="600" viewBox="0 0 600 600">
            <circle cx="300" cy="300" r="250" fill="url(#gradient)" />
            <defs>
              <linearGradient id="gradient">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Row gutter={[32, 32]} justify="center">
            {stats.map((stat, index) => (
              <Col xs={12} sm={6} key={index}>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <Statistic
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-center"
                    valueStyle={{ 
                      color: '#1677ff', 
                      fontSize: '2.5rem', 
                      fontWeight: 'bold' 
                    }}
                  />
                  <Text className="text-gray-600 text-lg">{stat.title}</Text>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-center mb-16"
          >
            <Title level={2} className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features for{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Modern Hiring
              </span>
            </Title>
            <Paragraph className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to conduct efficient, fair, and insightful interviews powered by cutting-edge AI technology
            </Paragraph>
          </motion.div>

          <Row gutter={[32, 32]}>
            {features.map((feature, index) => (
              <Col xs={24} md={12} lg={8} key={index}>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  onHoverStart={() => setHoveredFeature(index)}
                  onHoverEnd={() => setHoveredFeature(null)}
                >
                  <Card 
                    className={`h-full border-2 transition-all duration-300 hover:shadow-xl ${feature.color}`}
                    bodyStyle={{ padding: '2rem' }}
                  >
                    <div className="text-center mb-4">
                      <motion.div
                        animate={{ 
                          scale: hoveredFeature === index ? 1.1 : 1,
                          rotate: hoveredFeature === index ? 5 : 0 
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {feature.icon}
                      </motion.div>
                    </div>
                    <Title level={4} className="text-center mb-3 text-gray-800">
                      {feature.title}
                    </Title>
                    <Paragraph className="text-gray-600 text-center leading-relaxed">
                      {feature.description}
                    </Paragraph>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-center mb-16"
          >
            <Title level={2} className="text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </Title>
            <Paragraph className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get started with HireAI in just a few simple steps
            </Paragraph>
          </motion.div>

          <Row gutter={[48, 48]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
              >
                <Timeline
                  items={[
                    {
                      dot: <UserOutlined className="text-blue-600 text-lg" />,
                      children: (
                        <div>
                          <Title level={4}>Sign Up & Setup</Title>
                          <Paragraph className="text-gray-600">
                            Create your account and configure your hiring preferences in minutes
                          </Paragraph>
                        </div>
                      ),
                    },
                    {
                      dot: <CalendarOutlined className="text-green-600 text-lg" />,
                      children: (
                        <div>
                          <Title level={4}>Schedule Interview</Title>
                          <Paragraph className="text-gray-600">
                            Set up your interview parameters and let our AI handle the scheduling across time zones
                          </Paragraph>
                        </div>
                      ),
                    },
                    {
                      dot: <RobotOutlined className="text-purple-600 text-lg" />,
                      children: (
                        <div>
                          <Title level={4}>AI Conducts Interview</Title>
                          <Paragraph className="text-gray-600">
                            Our advanced AI analyzes responses, body language, and communication skills in real-time
                          </Paragraph>
                        </div>
                      ),
                    },
                    {
                      dot: <FileTextOutlined className="text-orange-600 text-lg" />,
                      children: (
                        <div>
                          <Title level={4}>Get Detailed Reports</Title>
                          <Paragraph className="text-gray-600">
                            Receive comprehensive analysis with scores, recommendations, and actionable insights
                          </Paragraph>
                        </div>
                      ),
                    },
                    {
                      dot: <TrophyOutlined className="text-red-600 text-lg" />,
                      children: (
                        <div>
                          <Title level={4}>Make Better Decisions</Title>
                          <Paragraph className="text-gray-600">
                            Use data-driven insights to make confident hiring decisions faster than ever
                          </Paragraph>
                        </div>
                      ),
                    },
                  ]}
                />
              </motion.div>
            </Col>

            <Col xs={24} lg={12}>
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
                  <ClockCircleOutlined className="text-6xl text-blue-600 mb-6" />
                  <Title level={3} className="mb-4">Save 60% of Your Time</Title>
                  <Paragraph className="text-lg text-gray-600 mb-6">
                    Automate your entire interview process while maintaining the human touch where it matters most
                  </Paragraph>
                  <SignedOut>
                    <SignUpButton mode="modal">
                      <Button 
                        type="primary" 
                        size="large"
                        icon={<PlayCircleOutlined />}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Get Started Now
                      </Button>
                    </SignUpButton>
                  </SignedOut>
                  <SignedIn>
                    <Button 
                      type="primary" 
                      size="large"
                      icon={<DashboardOutlined />}
                      className="bg-blue-600 hover:bg-blue-700"
                      href="#dashboard"
                    >
                      Access Dashboard
                    </Button>
                  </SignedIn>
                </div>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-center mb-16"
          >
            <Title level={2} className="text-4xl md:text-5xl font-bold mb-4">
              Loved by HR Teams Worldwide
            </Title>
            <Paragraph className="text-xl text-gray-600">
              See what industry leaders say about HireAI
            </Paragraph>
          </motion.div>

          <Row gutter={[32, 32]}>
            {testimonials.map((testimonial, index) => (
              <Col xs={24} md={8} key={index}>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="text-center mb-4">
                      <Avatar size={64} src={testimonial.avatar} className="mb-3" />
                      <Rate disabled defaultValue={testimonial.rating} className="mb-2" />
                    </div>
                    <Paragraph className="text-gray-600 italic mb-4 text-center">
                      "{testimonial.comment}"
                    </Paragraph>
                    <div className="text-center">
                      <Text strong className="block">{testimonial.name}</Text>
                      <Text type="secondary">{testimonial.role}</Text>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
          >
            <SignedOut>
              <Title level={2} className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Transform Your Hiring?
              </Title>
              <Paragraph className="text-xl text-blue-100 mb-8">
                Join thousands of companies using HireAI to hire better, faster, and more efficiently
              </Paragraph>
              <Space size="large">
                <SignUpButton mode="modal">
                  <Button 
                    type="default" 
                    size="large"
                    icon={<PlayCircleOutlined />}
                    className="h-12 px-8 text-lg bg-white text-blue-600 border-white hover:bg-gray-100"
                  >
                    Start Free Trial
                  </Button>
                </SignUpButton>
                <Button 
                  type="link" 
                  size="large"
                  className="h-12 px-8 text-lg text-white border-white hover:text-blue-200"
                >
                  Schedule Demo →
                </Button>
              </Space>
              <div className="mt-8">
                <Text className="text-blue-100">
                  ✓ No credit card required  ✓ 14-day free trial  ✓ Setup in minutes
                </Text>
              </div>
            </SignedOut>

            <SignedIn>
              <Title level={2} className="text-4xl md:text-5xl font-bold text-white mb-4">
                Welcome to the Future of Hiring!
              </Title>
              <Paragraph className="text-xl text-blue-100 mb-8">
                You're all set! Start conducting AI-powered interviews and transform your recruitment process
              </Paragraph>
              <Space size="large">
                <Button 
                  type="default" 
                  size="large"
                  icon={<DashboardOutlined />}
                  className="h-12 px-8 text-lg bg-white text-blue-600 border-white hover:bg-gray-100"
                  href="#dashboard"
                >
                  Go to Dashboard
                </Button>
                <Button 
                  type="link" 
                  size="large"
                  className="h-12 px-8 text-lg text-white border-white hover:text-blue-200"
                >
                  Schedule Your First Interview →
                </Button>
              </Space>
            </SignedIn>
          </motion.div>
        </div>
      </section>
    </div>
  );
};


export default HireAILandingPage;
