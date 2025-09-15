import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/layout/header"
import { ContactDialog } from "@/components/features/contact-dialog"
import { FAQSection } from "@/components/features/faq-section"
import {
  CheckCircle,
  Shield,
  BarChart3,
  Users,
  Clock,
  Award,
  ArrowRight,
  Star
} from "lucide-react"

const services = [
  {
    icon: CheckCircle,
    title: "Systematic Review",
    description: "Comprehensive evaluation processes that ensure your organization meets all healthcare standards.",
    features: [
      "Complete standards assessment",
      "Gap analysis and reporting",
      "Action plan development",
      "Progress tracking"
    ],
    badge: "Core Service",
    badgeVariant: "professional" as const
  },
  {
    icon: Shield,
    title: "Compliance Tracking",
    description: "Real-time monitoring of accreditation requirements with automated alerts and reporting.",
    features: [
      "Automated compliance monitoring",
      "Risk assessment tools",
      "Regulatory update notifications",
      "Audit trail maintenance"
    ],
    badge: "Most Popular",
    badgeVariant: "success" as const
  },
  {
    icon: BarChart3,
    title: "Digital Platform",
    description: "Advanced technology solution with seamless integration and intuitive user interface.",
    features: [
      "Cloud-based accessibility",
      "Real-time dashboard",
      "Mobile application",
      "API integrations"
    ],
    badge: "Technology",
    badgeVariant: "certified" as const
  }
]

const benefits = [
  {
    icon: Clock,
    title: "Save Time",
    description: "Reduce accreditation preparation time by up to 70% with automated processes."
  },
  {
    icon: Award,
    title: "Ensure Compliance",
    description: "Stay ahead of regulatory changes with real-time monitoring and alerts."
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Access to healthcare compliance specialists and ongoing professional guidance."
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="professional" className="mb-4">
            Professional Services
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 font-display">
            Comprehensive <span className="text-blue-600">Accreditation</span> Solutions
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto font-body leading-relaxed">
            Transform your healthcare organization's approach to accreditation with our systematic,
            technology-driven solutions designed by industry experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactDialog
              trigger={
                <Button variant="professional" size="lg" className="text-lg px-8 py-3">
                  Get Started Today
                </Button>
              }
            />
            <Button variant="professional-outline" size="lg" className="text-lg px-8 py-3">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-display">
              Our Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-body">
              Comprehensive solutions tailored to your organization's specific accreditation needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="text-left hover:professional-shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <Badge variant={service.badgeVariant}>
                      {service.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <ContactDialog
                    trigger={
                      <Button variant="professional-outline" className="w-full group">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    }
                    title={`Learn More About ${service.title}`}
                    description={`Get detailed information about our ${service.title.toLowerCase()} service and how it can benefit your organization.`}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-display">
              Why Choose ClinicIQ?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-body">
              Join hundreds of healthcare organizations that trust ClinicIQ for their accreditation needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2 font-display">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 font-body">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="bg-slate-50 rounded-lg p-8 text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-lg text-slate-700 mb-4 font-body italic">
              "ClinicIQ has transformed our approach to accreditation. The systematic process and
              expert support have made compliance management significantly more efficient and reliable."
            </blockquote>
            <cite className="text-slate-600 font-medium">
              Dr. Sarah Chen, Quality Director, Metropolitan Health Network
            </cite>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">
            Ready to Transform Your Accreditation Process?
          </h2>
          <p className="text-xl mb-8 opacity-90 font-body">
            Join leading healthcare organizations using ClinicIQ to streamline their compliance management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactDialog
              trigger={
                <Button variant="secondary" size="lg" className="text-lg px-8 py-3 bg-white text-blue-600 hover:bg-slate-50">
                  Start Free Trial
                </Button>
              }
            />
            <Button variant="outline" size="lg" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CQ</span>
                </div>
                <span className="text-xl font-bold font-display">ClinicIQ</span>
              </div>
              <p className="text-slate-300 font-body">
                Professional accreditation management for healthcare excellence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 font-display">Services</h3>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white smooth-transition">Systematic Review</a></li>
                <li><a href="#" className="hover:text-white smooth-transition">Compliance Tracking</a></li>
                <li><a href="#" className="hover:text-white smooth-transition">Digital Platform</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 font-display">Company</h3>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white smooth-transition">About</a></li>
                <li><a href="#" className="hover:text-white smooth-transition">Contact</a></li>
                <li><a href="#" className="hover:text-white smooth-transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 font-display">Contact</h3>
              <div className="text-slate-300 space-y-2">
                <p>1800 123 456</p>
                <p>info@cliniciq.com.au</p>
                <p>Australia</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 ClinicIQ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}