import { useState } from "react";
import { Settings, Moon, Sun, Bell, Volume2, VolumeX, Smartphone, Info, HelpCircle, Mail, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/hooks/use-theme";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);

  const appVersion = "1.0.0";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-20">
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700 px-4 py-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-slate-500 to-slate-600 rounded-xl flex items-center justify-center">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-slate-600 dark:text-slate-400">Customize your learning experience</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6 animate-slide-up">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Moon className="w-5 h-5 text-blue-500" />
              <span>Appearance</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  {theme === "dark" ? (
                    <Moon className="w-5 h-5 text-white" />
                  ) : (
                    <Sun className="w-5 h-5 text-white" />
                  )}
                </div>
                <div>
                  <div className="font-medium">Dark Mode</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Switch between light and dark themes
                  </div>
                </div>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={toggleTheme}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications & Sound */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Bell className="w-5 h-5 text-green-500" />
              <span>Notifications & Sound</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="font-medium">Push Notifications</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Get notified about your progress
                  </div>
                </div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  {soundEffects ? (
                    <Volume2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  )}
                </div>
                <div>
                  <div className="font-medium">Sound Effects</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Enable audio feedback during quizzes
                  </div>
                </div>
              </div>
              <Switch
                checked={soundEffects}
                onCheckedChange={setSoundEffects}
              />
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <Info className="w-5 h-5 text-orange-500" />
              <span>App Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="font-medium">Version</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Current app version
                  </div>
                </div>
              </div>
              <Badge variant="secondary">{appVersion}</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="font-medium">Rate QuizMaster</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Help us improve the app
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Rate App
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg">
              <HelpCircle className="w-5 h-5 text-purple-500" />
              <span>Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="ghost" className="w-full justify-start" size="lg">
              <HelpCircle className="w-5 h-5 mr-3" />
              Help & FAQ
            </Button>
            
            <Button variant="ghost" className="w-full justify-start" size="lg">
              <Mail className="w-5 h-5 mr-3" />
              Contact Support
            </Button>
          </CardContent>
        </Card>

        {/* About */}
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-2">QuizMaster</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
              A modern, offline-first quiz application designed to make learning fun and accessible anywhere, anytime.
            </p>
            <div className="flex items-center justify-center space-x-4 text-xs text-slate-400 dark:text-slate-500">
              <span>No account required</span>
              <span>•</span>
              <span>Works offline</span>
              <span>•</span>
              <span>Privacy focused</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}