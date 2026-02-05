import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, FileText, Settings, TrendingUp, AlertCircle } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your building management system
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Residents
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Units
            </CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-muted-foreground">
              +8% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Maintenance Requests
            </CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              +3 from yesterday
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              System Status
            </CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Online</div>
            <p className="text-xs text-muted-foreground">
              All systems operational
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates and activities in your building
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    New resident registered
                  </p>
                  <p className="text-sm text-muted-foreground">
                    John Doe moved into Unit A101
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">
                  2m ago
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Maintenance request
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Elevator repair needed in Building B
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">
                  1h ago
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Payment received
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Monthly rent from Unit C303
                  </p>
                </div>
                <div className="ml-auto text-sm text-muted-foreground">
                  3h ago
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center space-x-2 p-2 hover:bg-muted rounded-md cursor-pointer">
              <Users className="h-4 w-4" />
              <span className="text-sm">Add New Resident</span>
            </div>
            <div className="flex items-center space-x-2 p-2 hover:bg-muted rounded-md cursor-pointer">
              <FileText className="h-4 w-4" />
              <span className="text-sm">Create Maintenance Request</span>
            </div>
            <div className="flex items-center space-x-2 p-2 hover:bg-muted rounded-md cursor-pointer">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">View Reports</span>
            </div>
            <div className="flex items-center space-x-2 p-2 hover:bg-muted rounded-md cursor-pointer">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">System Alerts</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}