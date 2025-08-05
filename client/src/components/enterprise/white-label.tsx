import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Palette,
  Eye,
  Code,
  Download,
  Settings,
  Globe,
  Shield,
  Copy
} from "lucide-react";

const embeddingOptions = [
  {
    type: "iframe",
    title: "iFrame Embed",
    description: "Simple embed for any website",
    code: `<iframe src="https://augie.analytics/embed/dashboard" width="800" height="600"></iframe>`,
    features: ["Responsive", "Secure", "Easy setup"]
  },
  {
    type: "react",
    title: "React Component", 
    description: "Native React integration",
    code: `import { AugieDashboard } from '@augie/analytics-react';

function MyApp() {
  return <AugieDashboard apiKey="your_api_key" />;
}`,
    features: ["TypeScript support", "Custom styling", "Event callbacks"]
  },
  {
    type: "api",
    title: "REST API",
    description: "Build custom integrations",
    code: `curl -H "Authorization: Bearer your_api_key" \\
  https://api.augie.analytics/v1/dashboard/data`,
    features: ["Full control", "Custom UI", "Rate limiting"]
  }
];

const whitelabelFeatures = [
  {
    feature: "Custom Branding",
    description: "Your logo, colors, and domain",
    included: true
  },
  {
    feature: "Custom Domain",
    description: "analytics.yourcompany.com",
    included: true
  },
  {
    feature: "Remove Augie Branding",
    description: "Fully white-labeled experience",
    included: true
  },
  {
    feature: "Custom CSS/Styling",
    description: "Match your brand guidelines",
    included: true
  },
  {
    feature: "SSO Integration",
    description: "SAML, OAuth, Active Directory",
    included: true
  },
  {
    feature: "API Access",
    description: "Full REST API for integration",
    included: true
  }
];

export default function WhiteLabel() {
  return (
    <div className="space-y-6" data-testid="white-label">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">White-Label & Embedded Analytics</h3>
          <p className="text-sm text-gray-500">Embed Augie Analytics in your own products</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="secondary" className="bg-purple-100 text-purple-600">
            Enterprise
          </Badge>
          <Button className="bg-primary hover:bg-blue-700" data-testid="button-start-embedding">
            <Code className="w-4 h-4 mr-2" />
            Get Started
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Embedding Options */}
        <div className="space-y-4">
          <h4 className="text-md font-semibold text-gray-900">Integration Methods</h4>
          {embeddingOptions.map((option) => (
            <Card key={option.type} className="bg-surface shadow-sm border border-gray-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold text-gray-900">
                    {option.title}
                  </CardTitle>
                  <Button variant="outline" size="sm" data-testid={`copy-${option.type}`}>
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
                <p className="text-sm text-gray-600">{option.description}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-gray-900 rounded p-3 overflow-x-auto">
                  <code className="text-green-400 text-xs font-mono whitespace-pre">
                    {option.code}
                  </code>
                </div>
                <div className="flex flex-wrap gap-1">
                  {option.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* White-Label Features */}
        <div className="space-y-4">
          <h4 className="text-md font-semibold text-gray-900">White-Label Features</h4>
          <Card className="bg-surface shadow-sm border border-gray-200">
            <CardContent className="p-4">
              <div className="space-y-4">
                {whitelabelFeatures.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {item.feature}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.description}
                      </p>
                    </div>
                    <Badge 
                      variant={item.included ? "default" : "secondary"}
                      className={item.included ? "bg-green-100 text-green-700" : ""}
                    >
                      {item.included ? "Included" : "Add-on"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customization Preview */}
          <Card className="bg-surface shadow-sm border border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-gray-900">
                Customization Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Brand Colors</label>
                  <div className="flex space-x-2 mt-1">
                    <div className="w-8 h-8 bg-blue-600 rounded border cursor-pointer"></div>
                    <div className="w-8 h-8 bg-green-600 rounded border cursor-pointer"></div>
                    <div className="w-8 h-8 bg-purple-600 rounded border cursor-pointer"></div>
                    <div className="w-8 h-8 bg-red-600 rounded border cursor-pointer"></div>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Custom Domain</label>
                  <Input 
                    placeholder="analytics.yourcompany.com"
                    className="mt-1"
                    data-testid="input-custom-domain"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Logo URL</label>
                  <Input 
                    placeholder="https://yourcompany.com/logo.png"
                    className="mt-1"
                    data-testid="input-logo-url"
                  />
                </div>
              </div>
              <Button className="w-full" data-testid="button-preview-changes">
                <Eye className="w-4 h-4 mr-2" />
                Preview Changes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enterprise Stats */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Enterprise-Ready Platform
                </p>
                <p className="text-xs text-gray-600">
                  SOC 2 compliant • 99.9% uptime SLA • 24/7 support • Multi-region hosting
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">500+</p>
                <p className="text-xs text-gray-500">Embedded Apps</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-purple-600">99.9%</p>
                <p className="text-xs text-gray-500">Uptime SLA</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-600">10M+</p>
                <p className="text-xs text-gray-500">API Calls/Day</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}