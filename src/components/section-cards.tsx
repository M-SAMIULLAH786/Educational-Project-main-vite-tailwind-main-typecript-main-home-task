import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 gap-6 px-4 lg:grid-cols-2 xl:grid-cols-4 lg:gap-8 lg:px-6">
      {/* Total Revenue */}
      <Card className="@container/card rounded-2xl border-0 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardDescription className="text-emerald-700 dark:text-emerald-300 font-medium">Total Revenue</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums @[250px]/card:text-4xl text-emerald-900 dark:text-emerald-100">
              $1,250.00
            </CardTitle>
          </div>
          <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-800 dark:text-emerald-100 dark:border-emerald-600">
            <IconTrendingUp className="size-4" />
            +12.5%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-emerald-800 dark:text-emerald-200">
            Trending up this month <IconTrendingUp className="size-4" />
          </div>
          <div className="text-emerald-600 dark:text-emerald-400">Visitors for the last 6 months</div>
        </CardFooter>
      </Card>

      {/* New Customers */}
      <Card className="@container/card rounded-2xl border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardDescription className="text-blue-700 dark:text-blue-300 font-medium">New Customers</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums @[250px]/card:text-4xl text-blue-900 dark:text-blue-100">
              1,234
            </CardTitle>
          </div>
          <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200 dark:bg-red-800 dark:text-red-100 dark:border-red-600">
            <IconTrendingDown className="size-4" />
            -20%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-blue-800 dark:text-blue-200">
            Down 20% this period <IconTrendingDown className="size-4" />
          </div>
          <div className="text-blue-600 dark:text-blue-400">Acquisition needs attention</div>
        </CardFooter>
      </Card>

      {/* Active Accounts */}
      <Card className="@container/card rounded-2xl border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardDescription className="text-purple-700 dark:text-purple-300 font-medium">Active Accounts</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums @[250px]/card:text-4xl text-purple-900 dark:text-purple-100">
              45,678
            </CardTitle>
          </div>
          <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-800 dark:text-purple-100 dark:border-purple-600">
            <IconTrendingUp className="size-4" />
            +12.5%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-purple-800 dark:text-purple-200">
            Strong user retention <IconTrendingUp className="size-4" />
          </div>
          <div className="text-purple-600 dark:text-purple-400">Engagement exceed targets</div>
        </CardFooter>
      </Card>

      {/* Growth Rate */}
      <Card className="@container/card rounded-2xl border-0 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardDescription className="text-orange-700 dark:text-orange-300 font-medium">Growth Rate</CardDescription>
            <CardTitle className="text-3xl font-bold tabular-nums @[250px]/card:text-4xl text-orange-900 dark:text-orange-100">
              4.5%
            </CardTitle>
          </div>
          <Badge variant="outline" className="bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-800 dark:text-orange-100 dark:border-orange-600">
            <IconTrendingUp className="size-4" />
            +4.5%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium text-orange-800 dark:text-orange-200">
            Steady performance increase <IconTrendingUp className="size-4" />
          </div>
          <div className="text-orange-600 dark:text-orange-400">Meets growth projections</div>
        </CardFooter>
      </Card>
    </div>
  )
}
