import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Zap, Shield, Users, BarChart, Clock, Globe } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built with performance in mind. Optimized for speed and efficiency.',
  },
  {
    icon: Shield,
    title: 'Secure by Default',
    description: 'Enterprise-grade security with built-in authentication and authorization.',
  },
  {
    icon: Users,
    title: 'User Management',
    description: 'Complete user management system with roles and permissions.',
  },
  {
    icon: BarChart,
    title: 'Analytics Dashboard',
    description: 'Track your metrics with comprehensive analytics and insights.',
  },
  {
    icon: Clock,
    title: 'Real-time Updates',
    description: 'Get instant updates with real-time data synchronization.',
  },
  {
    icon: Globe,
    title: 'Global Scale',
    description: 'Deploy globally with edge functions and distributed infrastructure.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 md:px-8 bg-muted/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Everything you need to succeed</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features to help you build and scale your SaaS application
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
