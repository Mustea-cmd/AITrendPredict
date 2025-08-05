import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { 
  Globe,
  Users,
  MapPin,
  TrendingUp,
  Clock,
  CheckCircle
} from "lucide-react";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸", progress: 100, users: "2.4M" },
  { code: "es", name: "Español", flag: "🇪🇸", progress: 95, users: "890K" },
  { code: "fr", name: "Français", flag: "🇫🇷", progress: 88, users: "650K" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", progress: 82, users: "520K" },
  { code: "zh", name: "中文", flag: "🇨🇳", progress: 76, users: "1.2M" },
  { code: "ja", name: "日本語", flag: "🇯🇵", progress: 68, users: "340K" },
  { code: "ko", name: "한국어", flag: "🇰🇷", progress: 45, users: "180K" },
  { code: "pt", name: "Português", flag: "🇧🇷", progress: 65, users: "420K" }
];

const regions = [
  {
    name: "North America",
    revenue: "$1.2M",
    growth: "+18%",
    users: "1.8M",
    penetration: 45,
    primaryLanguage: "English"
  },
  {
    name: "Europe",
    revenue: "$890K", 
    growth: "+24%",
    users: "1.4M",
    penetration: 38,
    primaryLanguage: "Multi-language"
  },
  {
    name: "Asia Pacific",
    revenue: "$650K",
    growth: "+156%",
    users: "2.1M", 
    penetration: 12,
    primaryLanguage: "Chinese/Japanese"
  },
  {
    name: "Latin America",
    revenue: "$340K",
    growth: "+89%",
    users: "680K",
    penetration: 22,
    primaryLanguage: "Spanish/Portuguese"
  }
];

const localizations = [
  {
    feature: "Dashboard Text",
    status: "complete",
    languages: 8
  },
  {
    feature: "Chart Labels", 
    status: "complete",
    languages: 8
  },
  {
    feature: "Error Messages",
    status: "complete", 
    languages: 6
  },
  {
    feature: "Help Documentation",
    status: "in-progress",
    languages: 4
  },
  {
    feature: "Email Templates",
    status: "in-progress",
    languages: 3
  },
  {
    feature: "Mobile App",
    status: "planned",
    languages: 0
  }
];

export default function MultiLanguage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "complete":
        return "bg-green-100 text-green-700";
      case "in-progress":
        return "bg-yellow-100 text-yellow-700";
      case "planned":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "complete":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "in-progress":
        return <Clock className="w-4 h-4 text-yellow-600" />;
      default:
        return <Globe className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6" data-testid="multi-language">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Global Market & Localization</h3>
          <p className="text-sm text-gray-500">Multi-language support and regional analytics</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select defaultValue="en" data-testid="language-selector">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  <span className="flex items-center space-x-2">
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Badge variant="secondary" className="bg-blue-100 text-blue-600">
            8 Languages
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Support */}
        <div className="space-y-4">
          <h4 className="text-md font-semibold text-gray-900">Language Support</h4>
          <Card className="bg-surface shadow-sm border border-gray-200">
            <CardContent className="p-4">
              <div className="space-y-4">
                {languages.map((lang) => (
                  <div key={lang.code} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{lang.flag}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {lang.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {lang.users} active users
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Progress value={lang.progress} className="w-16 h-2" />
                        <span className="text-xs text-gray-600 w-8">
                          {lang.progress}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">Complete</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Regional Performance */}
        <div className="space-y-4">
          <h4 className="text-md font-semibold text-gray-900">Regional Performance</h4>
          <Card className="bg-surface shadow-sm border border-gray-200">
            <CardContent className="p-4">
              <div className="space-y-4">
                {regions.map((region, index) => (
                  <div 
                    key={index}
                    className="p-3 bg-gray-50 rounded-lg"
                    data-testid={`region-${region.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-900">
                          {region.name}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-3 h-3 text-green-600" />
                        <span className="text-xs text-green-600 font-medium">
                          {region.growth}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {region.revenue}
                        </p>
                        <p className="text-xs text-gray-500">Revenue</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {region.users}
                        </p>
                        <p className="text-xs text-gray-500">Users</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {region.penetration}%
                        </p>
                        <p className="text-xs text-gray-500">Penetration</p>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-200">
                      <p className="text-xs text-gray-600">
                        Primary: {region.primaryLanguage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Localization Progress */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-gray-900">
            Localization Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {localizations.map((item, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                data-testid={`localization-${item.feature.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="flex items-center space-x-3">
                  {getStatusIcon(item.status)}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {item.feature}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.languages} languages
                    </p>
                  </div>
                </div>
                <Badge className={getStatusColor(item.status)}>
                  {item.status.replace("-", " ")}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Global Stats */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Global Reach & Impact
                </p>
                <p className="text-xs text-gray-600">
                  Available in 8 languages • Serving 6.3M users worldwide • GDPR & regional compliance
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-lg font-bold text-green-600">95%</p>
                <p className="text-xs text-gray-500">Avg Translation</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">4.2M</p>
                <p className="text-xs text-gray-500">International Users</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-purple-600">38%</p>
                <p className="text-xs text-gray-500">Global Growth</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}