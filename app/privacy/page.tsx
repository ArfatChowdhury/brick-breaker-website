'use client';

import { useEffect, useState } from 'react';

export default function PrivacyPolicy() {
  const [lastUpdated] = useState('April 18, 2026');

  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100">
      {/* Neon background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-magenta-500/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-linear-to-br from-cyan-400 to-magenta-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
                  <span className="text-white text-xl font-bold">🚀</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent">
                    Brick Strike
                  </h1>
                  <p className="text-gray-400 text-sm">Privacy Policy</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Last Updated</p>
                <p className="text-sm text-gray-300">{lastUpdated}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 py-12">
          {/* Introduction */}
          <section className="mb-12">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 shadow-2xl">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent">
                Privacy Policy
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Welcome to Brick Strike! We respect your privacy and are committed to protecting your personal information. 
                This Privacy Policy explains how we collect, use, and share information when you play our mobile game.
              </p>
              <p className="text-gray-400 text-sm">
                <strong>App:</strong> Brick Strike<br />
                <strong>Platform:</strong> Android (Google Play Store)<br />
                <strong>Package:</strong> com.brickstrike<br />
                <strong>Developer:</strong> Individual Developer
              </p>
            </div>
          </section>

          {/* Table of Contents */}
          <section className="mb-12">
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold mb-4 text-cyan-400">Table of Contents</h3>
              <nav className="space-y-2">
                {[
                  { id: 'information-collection', title: 'Information Collection' },
                  { id: 'use-of-data', title: 'How We Use Your Data' },
                  { id: 'advertisements', title: 'Advertisements' },
                  { id: 'analytics', title: 'Analytics' },
                  { id: 'data-retention', title: 'Data Retention' },
                  { id: 'children-privacy', title: "Children's Privacy" },
                  { id: 'cookies', title: 'Cookies and Similar Technologies' },
                  { id: 'third-party', title: 'Third-Party Services' },
                  { id: 'data-security', title: 'Data Security' },
                  { id: 'contact', title: 'Contact Information' }
                ].map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="block w-full text-left px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors duration-200 text-gray-300 hover:text-cyan-400"
                  >
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </section>

          {/* Policy Sections */}
          <div className="space-y-8">
            <section id="information-collection" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Information Collection</h3>
                <p className="text-gray-300 leading-relaxed">
                  Brick Strike may collect certain information automatically when you use our app, including:
                </p>
                <ul className="mt-4 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    Device information (model, operating system version)
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    Game performance data and crash reports
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    High scores and achievements (stored locally)
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    Anonymous usage statistics
                  </li>
                </ul>
              </div>
            </section>

            <section id="use-of-data" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">How We Use Your Data</h3>
                <p className="text-gray-300 leading-relaxed">
                  We use the collected information for the following purposes:
                </p>
                <ul className="mt-4 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    To provide and maintain the game experience
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    To display relevant advertisements
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    To improve game performance and fix bugs
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    To analyze usage patterns and optimize gameplay
                  </li>
                </ul>
              </div>
            </section>

            <section id="advertisements" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Advertisements</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Brick Strike is a free-to-play game supported by advertisements. We use <strong>Google AdMob</strong> 
                  to display ads within the game.
                </p>
                <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4 mb-4">
                  <p className="text-yellow-300 text-sm">
                    <strong>Important:</strong> Google AdMob may collect device identifiers and location data 
                    for the purpose of delivering personalized advertisements. This data collection is performed 
                    by Google&apos;s advertising services and is subject to Google&apos;s privacy policies.
                  </p>
                </div>
                <p className="text-gray-300">
                  You can control personalized advertising through your device settings and Google's ad settings.
                </p>
              </div>
            </section>

            <section id="analytics" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Analytics</h3>
                <p className="text-gray-300 leading-relaxed">
                  We use basic analytics to understand how players interact with our game. This includes:
                </p>
                <ul className="mt-4 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    High scores and achievements (stored locally using AsyncStorage)
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    Session duration and frequency
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    Level completion rates
                  </li>
                </ul>
                <p className="text-gray-300 mt-4">
                  No personal information is collected through our analytics system.
                </p>
              </div>
            </section>

            <section id="data-retention" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Data Retention</h3>
                <p className="text-gray-300 leading-relaxed">
                  We do not store personal player data on our own servers. All game progress, high scores, 
                  and achievements are stored locally on your device using AsyncStorage.
                </p>
                <p className="text-gray-300 mt-4">
                  If you uninstall the game, all locally stored data will be permanently deleted from your device.
                </p>
              </div>
            </section>

            <section id="children-privacy" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Children's Privacy</h3>
                <p className="text-gray-300 leading-relaxed">
                  Brick Strike is safe for players of all ages. We do not knowingly collect personal information 
                  from children under 13 years of age. If you are a parent or guardian and believe your child 
                  has provided us with personal information, please contact us immediately.
                </p>
                <p className="text-gray-300 mt-4">
                  Our compliance with the Children&apos;s Online Privacy Protection Act (COPPA) includes:
                </p>
                <ul className="mt-4 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    No collection of personal information from children under 13
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    Safe and age-appropriate content
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    No social features that could expose children to risks
                  </li>
                </ul>
              </div>
            </section>

            <section id="cookies" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Cookies and Similar Technologies</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our mobile app does not use traditional web cookies. However, third-party advertising services 
                  like Google AdMob may use device identifiers and similar technologies for ad targeting purposes.
                </p>
              </div>
            </section>

            <section id="third-party" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Third-Party Services</h3>
                <p className="text-gray-300 leading-relaxed">
                  Brick Strike integrates with the following third-party services:
                </p>
                <ul className="mt-4 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    <strong>Google AdMob:</strong> For displaying advertisements
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    <strong>Google Play Services:</strong> For app functionality and analytics
                  </li>
                </ul>
                <p className="text-gray-300 mt-4">
                  These services have their own privacy policies and data collection practices.
                </p>
              </div>
            </section>

            <section id="data-security" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Data Security</h3>
                <p className="text-gray-300 leading-relaxed">
                  We implement appropriate security measures to protect your information. However, no method of 
                  transmission over the internet is 100% secure. While we strive to protect your data, we cannot 
                  guarantee absolute security.
                </p>
              </div>
            </section>

            <section id="contact" className="scroll-mt-24">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-magenta-400">Contact Information</h3>
                <p className="text-gray-300 leading-relaxed">
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our data 
                  practices, please contact us:
                </p>
                <div className="mt-6 bg-gray-800/50 rounded-lg p-4 border border-cyan-500/30">
                  <p className="text-cyan-400 font-semibold">Support Email:</p>
                  <p className="text-gray-300">limnersapp@gmail.com</p>
                </div>
                <p className="text-gray-300 mt-4 text-sm">
                  We will respond to your inquiry within 30 days.
                </p>
              </div>
            </section>
          </div>

          {/* Policy Updates */}
          <section className="mt-12 mb-8">
            <div className="bg-linear-to-r from-cyan-900/20 to-magenta-900/20 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
              <h3 className="text-xl font-bold mb-4 text-cyan-400">Policy Updates</h3>
              <p className="text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. The updated version will be indicated by a 
                revised "Last Updated" date. We encourage you to review this Privacy Policy periodically for any changes.
              </p>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800 bg-black/50 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-linear-to-br from-cyan-400 to-magenta-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🚀</span>
                </div>
                <span className="text-gray-400">© 2026 Brick Strike. All rights reserved.</span>
              </div>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Support</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
