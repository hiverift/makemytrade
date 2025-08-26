import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { GraduationCap, BookOpen, Users, Award, Plus, Edit3, Eye } from "lucide-react";

export function AcademyManagement() {
  const academyStats = [
    { label: 'Total Courses', value: '24', icon: BookOpen },
    { label: 'Active Students', value: '3,456', icon: Users },
    { label: 'Certificates Issued', value: '1,847', icon: Award },
    { label: 'Course Completion Rate', value: '73%', icon: GraduationCap }
  ];

  const courses = [
    {
      id: 'course_001',
      title: 'Forex Trading Fundamentals',
      instructor: 'John Expert',
      students: 1234,
      completionRate: 85,
      status: 'published',
      lastUpdated: '2024-01-20'
    },
    {
      id: 'course_002',
      title: 'Advanced Copy Trading Strategies',
      instructor: 'Sarah Master',
      students: 856,
      completionRate: 78,
      status: 'published',
      lastUpdated: '2024-01-18'
    },
    {
      id: 'course_003',
      title: 'Risk Management in Trading',
      instructor: 'Mike Trader',
      students: 0,
      completionRate: 0,
      status: 'draft',
      lastUpdated: '2024-01-25'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {academyStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon size={24} className="text-brand-blue" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Course Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Course Management</CardTitle>
              <CardDescription>Manage courses, content, and student progress</CardDescription>
            </div>
            <Button className="bg-brand-blue hover:bg-brand-blue/90">
              <Plus size={16} className="mr-2" />
              Add Course
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium">{course.title}</h4>
                    <p className="text-sm text-gray-600">by {course.instructor}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant="outline" 
                      className={
                        course.status === 'published' 
                          ? 'text-green-600 border-green-600' 
                          : 'text-yellow-600 border-yellow-600'
                      }
                    >
                      {course.status.toUpperCase()}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Eye size={16} />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit3 size={16} />
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <p className="text-sm text-gray-600">Students Enrolled</p>
                    <p className="font-medium">{course.students.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Completion Rate</p>
                    <p className="font-medium">{course.completionRate}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Last Updated</p>
                    <p className="font-medium">{course.lastUpdated}</p>
                  </div>
                </div>
                
                {course.completionRate > 0 && (
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Course Progress</span>
                      <span>{course.completionRate}%</span>
                    </div>
                    <Progress value={course.completionRate} className="h-2" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Student Progress Overview */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Student Progress Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Course Enrollments This Month</span>
                <span className="font-bold text-brand-blue">+15.3%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Average Course Rating</span>
                <span className="font-bold">4.8/5.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Certificates Issued This Month</span>
                <span className="font-bold text-green-600">347</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Most Popular Course</span>
                <span className="font-bold">Forex Fundamentals</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Average Session Duration</span>
                <span className="font-bold">24 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Drop-off Rate</span>
                <span className="font-bold text-red-600">12%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}