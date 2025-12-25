import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { User, Bell, Shield, Lock, Globe, Moon } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your account preferences and system configurations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation Sidebar (Mock) */}
        <div className="lg:col-span-1 space-y-2">
          <button className="w-full flex items-center space-x-3 px-4 py-3 bg-white dark:bg-white/10 rounded-lg text-sm font-medium text-gray-900 dark:text-white shadow-sm border border-gray-200 dark:border-white/5">
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
            <Shield className="w-4 h-4" />
            <span>Security</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
            <Globe className="w-4 h-4" />
            <span>Language & Region</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="border-b border-gray-100 dark:border-white/5 pb-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Profile Information</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Update your personal details and public profile.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center text-xl font-bold text-gray-600 dark:text-gray-300">
                  AM
                </div>
                <div>
                  <Button variant="secondary" size="sm" className="mb-1">Change Avatar</Button>
                  <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
                  <input type="text" defaultValue="Alex" className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
                  <input type="text" defaultValue="Morgan" className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                  <input type="email" defaultValue="alex.morgan@onshore.com" className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-300 dark:border-white/10 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                 <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                  <input type="text" defaultValue="Operations Manager" disabled className="w-full px-3 py-2 bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-sm text-gray-500 cursor-not-allowed" />
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </Card>

          <Card>
            <div className="border-b border-gray-100 dark:border-white/5 pb-4 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Preferences</h2>
            </div>
            
            <div className="space-y-4">
               <div className="flex items-center justify-between py-2">
                 <div>
                   <h3 className="text-sm font-medium text-gray-900 dark:text-white">Email Notifications</h3>
                   <p className="text-xs text-gray-500">Receive daily digest of tasks and alerts.</p>
                 </div>
                 <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300 checked:right-0 checked:border-blue-600"/>
                    <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-gray-300 cursor-pointer checked:bg-blue-600"></label>
                </div>
               </div>

               <div className="flex items-center justify-between py-2 border-t border-gray-100 dark:border-white/5">
                 <div>
                   <h3 className="text-sm font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                   <p className="text-xs text-gray-500">Enable 2FA for enhanced security.</p>
                 </div>
                 <Button variant="secondary" size="sm">Enable</Button>
               </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};