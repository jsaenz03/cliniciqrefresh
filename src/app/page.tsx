import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/layout/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6 font-display">
            Systematic <span className="text-blue-600">Accreditation</span> Management
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto font-body leading-relaxed">
            Streamline your organization's accreditation process with our comprehensive digital platform
            designed specifically for healthcare professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="professional" size="lg" className="text-lg px-8 py-3">
              Start Free Trial
            </Button>
            <Button variant="professional-outline" size="lg" className="text-lg px-8 py-3">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-display">
              Complete Solution for Healthcare Excellence
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-body">
              Our platform provides everything you need to maintain and exceed accreditation standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <CardTitle>Compliance Tracking</CardTitle>
                <CardDescription>
                  Real-time monitoring of accreditation requirements with automated alerts and reporting.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                  </svg>
                </div>
                <CardTitle>Systematic Reviews</CardTitle>
                <CardDescription>
                  Comprehensive evaluation processes that ensure your organization meets all standards.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <CardTitle>Digital Platform</CardTitle>
                <CardDescription>
                  Advanced technology solution with seamless integration and intuitive user interface.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 font-display">
              Get Expert Consultation
            </h2>
            <p className="text-lg text-slate-600 font-body">
              Connect with our team to learn how ClinicIQ can transform your accreditation process.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Contact Our Team</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Professional Email</Label>
                  <Input id="email" type="email" placeholder="john.doe@hospital.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input id="organization" placeholder="Medical Center Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    rows={4}
                    className="flex w-full rounded-md border border-slate-300 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 smooth-transition"
                    placeholder="Tell us about your accreditation needs..."
                  />
                </div>
                <Button type="submit" variant="professional" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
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