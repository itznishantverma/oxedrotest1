import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Check } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "99",
      period: "month",
      description: "Perfect for small institutes and schools",
      features: [
        "Up to 500 students",
        "Basic student management",
        "Academic calendar",
        "Parent communication",
        "Email support",
        "Standard reports"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "299",
      period: "month", 
      description: "Ideal for growing educational institutes",
      features: [
        "Up to 2,000 students",
        "Advanced student management",
        "Financial management",
        "Analytics dashboard",
        "API integrations",
        "Priority support",
        "Custom reports",
        "Mobile app access"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "599",
      period: "month",
      description: "Complete solution for large institutions",
      features: [
        "Unlimited students",
        "Multi-campus support",
        "Advanced analytics",
        "Custom integrations",
        "24/7 support",
        "Dedicated account manager",
        "Advanced security",
        "White-label options"
      ],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Simple, Transparent{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Pricing
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your institute. No hidden fees, no setup costs. 
              Scale as you grow with our flexible pricing options.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative group hover:shadow-xl transition-all duration-300 ${
                plan.popular 
                  ? 'border-2 border-blue-500 bg-white shadow-lg' 
                  : 'border-0 bg-white/70 backdrop-blur-sm'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-gray-900">
                      ${plan.price}
                      <span className="text-lg font-normal text-gray-600">/{plan.period}</span>
                    </div>
                    <p className="text-gray-600">{plan.description}</p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full py-3 ${
                      plan.popular 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enterprise Contact */}
          <div className="text-center space-y-6 bg-white/70 backdrop-blur-sm rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gray-900">Need a Custom Solution?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              For large institutions with specific requirements, we offer custom enterprise solutions 
              with dedicated support and tailored features.
            </p>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4">
              Contact Sales Team
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}