import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, X, Crown, Star, Zap } from "lucide-react";

const competitorAnalysis = [
  {
    name: "Tableau",
    price: "$70-150/user/month",
    strengths: ["Advanced visualization", "Large user base", "Enterprise features"],
    weaknesses: ["Complex setup", "Expensive", "Steep learning curve"],
    marketShare: "34%",
    rating: 4.2
  },
  {
    name: "Power BI",
    price: "$10-20/user/month", 
    strengths: ["Microsoft integration", "Affordable", "Easy to use"],
    weaknesses: ["Limited customization", "Performance issues", "Basic AI"],
    marketShare: "28%",
    rating: 4.0
  },
  {
    name: "ThoughtSpot",
    price: "$1,250+/month",
    strengths: ["Search-driven", "AI-powered", "Real-time"],
    weaknesses: ["Very expensive", "Limited integrations", "New platform"],
    marketShare: "8%",
    rating: 4.4
  },
  {
    name: "Looker",
    price: "$200k+/year",
    strengths: ["Data modeling", "Google Cloud", "Governance"],
    weaknesses: ["Enterprise only", "Complex", "Expensive"],
    marketShare: "12%",
    rating: 4.1
  }
];

const augieStrategy = {
  starter: {
    name: "Starter",
    price: "$25/user/month",
    features: [
      "5 users included",
      "Basic dashboards",
      "Standard integrations",
      "Email support",
      "Mobile access"
    ],
    target: "Small teams & startups",
    positioning: "Entry-level BI with AI"
  },
  professional: {
    name: "Professional", 
    price: "$75/user/month",
    features: [
      "Unlimited users",
      "Advanced AI analytics",
      "100+ integrations",
      "Real-time data",
      "Custom dashboards",
      "Priority support"
    ],
    target: "Growing SaaS companies",
    positioning: "AI-first analytics platform"
  },
  enterprise: {
    name: "Enterprise",
    price: "Custom pricing",
    features: [
      "Everything in Professional",
      "White-label options",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantees",
      "Advanced security"
    ],
    target: "Large enterprises",
    positioning: "Complete analytics solution"
  }
};

export default function PricingStrategy() {
  return (
    <div className="space-y-6" data-testid="pricing-strategy">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Competitive Pricing Strategy</h3>
          <p className="text-sm text-gray-500">Market positioning and pricing analysis</p>
        </div>
        <Badge variant="secondary" className="bg-green-100 text-green-600">
          Market Disruptor
        </Badge>
      </div>

      {/* Augie Pricing Tiers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="text-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-4 h-4 text-blue-600" />
            </div>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {augieStrategy.starter.name}
            </CardTitle>
            <div className="text-3xl font-bold text-primary">
              {augieStrategy.starter.price}
            </div>
            <p className="text-sm text-gray-600">{augieStrategy.starter.target}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {augieStrategy.starter.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            <Badge variant="outline" className="w-full justify-center">
              {augieStrategy.starter.positioning}
            </Badge>
            <Button className="w-full">Start Free Trial</Button>
          </CardContent>
        </Card>

        <Card className="bg-surface shadow-lg border-2 border-primary relative">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-primary text-white">Most Popular</Badge>
          </div>
          <CardHeader className="text-center">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Crown className="w-4 h-4 text-purple-600" />
            </div>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {augieStrategy.professional.name}
            </CardTitle>
            <div className="text-3xl font-bold text-primary">
              {augieStrategy.professional.price}
            </div>
            <p className="text-sm text-gray-600">{augieStrategy.professional.target}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {augieStrategy.professional.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            <Badge variant="outline" className="w-full justify-center border-primary text-primary">
              {augieStrategy.professional.positioning}
            </Badge>
            <Button className="w-full bg-primary hover:bg-blue-700">Get Started</Button>
          </CardContent>
        </Card>

        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="text-center">
            <div className="w-8 h-8 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Zap className="w-4 h-4 text-yellow-600" />
            </div>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {augieStrategy.enterprise.name}
            </CardTitle>
            <div className="text-3xl font-bold text-primary">
              {augieStrategy.enterprise.price}
            </div>
            <p className="text-sm text-gray-600">{augieStrategy.enterprise.target}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {augieStrategy.enterprise.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            <Badge variant="outline" className="w-full justify-center">
              {augieStrategy.enterprise.positioning}
            </Badge>
            <Button variant="outline" className="w-full">Contact Sales</Button>
          </CardContent>
        </Card>
      </div>

      {/* Competitor Analysis */}
      <Card className="bg-surface shadow-sm border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">
            Competitor Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Platform</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Pricing</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Market Share</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Rating</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Strengths</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Weaknesses</th>
                </tr>
              </thead>
              <tbody>
                {competitorAnalysis.map((competitor, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <span className="font-medium text-gray-900">{competitor.name}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-700">{competitor.price}</span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{competitor.marketShare}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{competitor.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {competitor.strengths.slice(0, 2).map((strength, i) => (
                          <Badge key={i} variant="secondary" className="bg-green-100 text-green-700 text-xs">
                            {strength}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {competitor.weaknesses.slice(0, 2).map((weakness, i) => (
                          <Badge key={i} variant="secondary" className="bg-red-100 text-red-700 text-xs">
                            {weakness}
                          </Badge>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
                {/* Augie Row */}
                <tr className="border-b border-gray-100 bg-blue-50">
                  <td className="py-3 px-4">
                    <span className="font-bold text-primary">Augie Analytics</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-primary">$25-75/user</span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge className="bg-primary text-white">New Entrant</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">4.8</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                        AI-first
                      </Badge>
                      <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                        Affordable
                      </Badge>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 text-xs">
                        New platform
                      </Badge>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Strategic Advantages */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <Crown className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  Competitive Advantages
                </p>
                <p className="text-xs text-gray-600">
                  70% cost savings • AI-first design • 5-minute setup • SaaS-focused features
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-lg font-bold text-purple-600">70%</p>
                <p className="text-xs text-gray-500">Cost Savings</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-600">5min</p>
                <p className="text-xs text-gray-500">Setup Time</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-600">$50M</p>
                <p className="text-xs text-gray-500">Market Opportunity</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}