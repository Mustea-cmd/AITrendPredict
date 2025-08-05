import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  MessageCircle, 
  Share2, 
  Bell, 
  Eye,
  Clock,
  Users,
  Star,
  Send,
  Plus,
  Bookmark
} from "lucide-react";

const teamMembers = [
  {
    id: "1",
    name: "Mustapha Lawal", 
    role: "Owner",
    avatar: "ML",
    status: "online",
    lastActive: "now"
  },
  {
    id: "2", 
    name: "Sarah Chen",
    role: "Data Analyst",
    avatar: "SC",
    status: "online", 
    lastActive: "5m ago"
  },
  {
    id: "3",
    name: "John Smith", 
    role: "Marketing Manager",
    avatar: "JS",
    status: "away",
    lastActive: "1h ago"
  },
  {
    id: "4",
    name: "Emily Davis",
    role: "Product Manager", 
    avatar: "ED",
    status: "offline",
    lastActive: "2h ago"
  }
];

const comments = [
  {
    id: "1",
    author: "Sarah Chen",
    avatar: "SC", 
    content: "Revenue forecast looks promising! The 18.5% growth aligns with our product launch timeline.",
    timestamp: "2 minutes ago",
    replies: 1
  },
  {
    id: "2",
    author: "John Smith", 
    avatar: "JS",
    content: "Should we create alerts for the churn prediction? 23 at-risk customers need immediate attention.",
    timestamp: "15 minutes ago", 
    replies: 0
  },
  {
    id: "3",
    author: "Emily Davis",
    avatar: "ED",
    content: "The European market opportunity is interesting. Can we drill down into specific countries?",
    timestamp: "1 hour ago",
    replies: 2
  }
];

const sharedReports = [
  {
    id: "1",
    title: "Q4 Revenue Analysis",
    sharedBy: "Mustapha Lawal", 
    sharedWith: "Team",
    views: 12,
    lastViewed: "5 minutes ago",
    isStarred: true
  },
  {
    id: "2",
    title: "Customer Churn Deep Dive",
    sharedBy: "Sarah Chen",
    sharedWith: "Leadership Team", 
    views: 8,
    lastViewed: "2 hours ago",
    isStarred: false
  },
  {
    id: "3", 
    title: "Marketing Campaign ROI",
    sharedBy: "John Smith",
    sharedWith: "Marketing Team",
    views: 15,
    lastViewed: "1 day ago", 
    isStarred: true
  }
];

export default function TeamFeatures() {
  const [newComment, setNewComment] = useState("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away": 
        return "bg-yellow-500";
      case "offline":
        return "bg-gray-400";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="team-features">
      {/* Team Members & Activity */}
      <div className="space-y-6">
        {/* Team Members */}
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900">
                Team Members
              </CardTitle>
              <Button variant="outline" size="sm" data-testid="button-invite-member">
                <Plus className="w-4 h-4 mr-2" />
                Invite
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {teamMembers.map((member) => (
              <div 
                key={member.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                data-testid={`team-member-${member.id}`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs font-medium">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div 
                      className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {member.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {member.role}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      member.status === 'online' ? 'border-green-300 text-green-700' :
                      member.status === 'away' ? 'border-yellow-300 text-yellow-700' :
                      'border-gray-300 text-gray-700'
                    }`}
                  >
                    {member.status}
                  </Badge>
                  <p className="text-xs text-gray-400 mt-1">
                    {member.lastActive}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Shared Reports */}
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900">
                Shared Reports
              </CardTitle>
              <Button variant="outline" size="sm" data-testid="button-share-report">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {sharedReports.map((report) => (
              <div 
                key={report.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                data-testid={`shared-report-${report.id}`}
              >
                <div className="flex items-center space-x-3">
                  {report.isStarred && (
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {report.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      by {report.sharedBy} • {report.sharedWith}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{report.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{report.lastViewed}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Comments & Collaboration */}
      <div className="space-y-6">
        {/* Discussion Thread */}
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-900">
                Team Discussion
              </CardTitle>
              <Badge variant="secondary" className="bg-blue-100 text-blue-600">
                <MessageCircle className="w-3 h-3 mr-1" />
                {comments.length} comments
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Comments List */}
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {comments.map((comment) => (
                <div 
                  key={comment.id}
                  className="flex space-x-3 p-3 bg-gray-50 rounded-lg"
                  data-testid={`comment-${comment.id}`}
                >
                  <Avatar className="w-6 h-6 flex-shrink-0">
                    <AvatarFallback className="text-xs">
                      {comment.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="text-sm font-medium text-gray-900">
                        {comment.author}
                      </p>
                      <span className="text-xs text-gray-500">
                        {comment.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">
                      {comment.content}
                    </p>
                    {comment.replies > 0 && (
                      <Button variant="ghost" size="sm" className="mt-2 text-xs">
                        {comment.replies} {comment.replies === 1 ? 'reply' : 'replies'}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* New Comment */}
            <div className="space-y-3 pt-3 border-t border-gray-200">
              <Textarea
                placeholder="Add a comment or ask a question..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px]"
                data-testid="textarea-new-comment"
              />
              <div className="flex justify-between items-center">
                <Button variant="ghost" size="sm">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save as Note
                </Button>
                <Button 
                  disabled={!newComment.trim()}
                  className="bg-primary hover:bg-blue-700"
                  data-testid="button-post-comment"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Post Comment
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-surface shadow-sm border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Sarah Chen</span> commented on Q4 Revenue Analysis
                  </p>
                  <p className="text-xs text-gray-500">5 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">John Smith</span> shared Marketing Campaign ROI
                  </p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Emily Davis</span> created a new alert for churn prediction
                  </p>
                  <p className="text-xs text-gray-500">3 hours ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}