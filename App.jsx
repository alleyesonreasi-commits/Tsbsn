
import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "./components/ui/button"
import { ArrowRight, CheckCircle2, Star, Settings } from "lucide-react"
import { useToast } from "./components/ui/use-toast"
import AdminPanel from "./components/AdminPanel"
import { getLocalStorage, setLocalStorage } from "./lib/utils"

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

// Initial data
const initialFeatures = [
  {
    title: "Smart Automation",
    description: "Automate repetitive tasks and focus on what matters most to your business."
  },
  {
    title: "Real-time Analytics",
    description: "Get instant insights with our powerful analytics dashboard."
  },
  {
    title: "Secure Platform",
    description: "Your data is protected with enterprise-grade security measures."
  }
]

const initialPricingPlans = [
  {
    name: "Starter",
    price: "29",
    description: "Perfect for small businesses and startups",
    recommended: false
  },
  {
    name: "Professional",
    price: "99",
    description: "Ideal for growing businesses",
    recommended: true
  },
  {
    name: "Enterprise",
    price: "299",
    description: "For large organizations with advanced needs",
    recommended: false
  }
]

const initialTestimonials = [
  {
    content: "This platform has completely transformed how we handle our daily operations. The automation features alone have saved us countless hours.",
    name: "Sarah Johnson",
    role: "Marketing Director"
  },
  {
    content: "The analytics capabilities are incredible. We can now make data-driven decisions with confidence and see real results.",
    name: "Michael Chen",
    role: "Product Manager"
  }
]

const initialHeroContent = {
  title: "Transform Your Digital Experience with",
  subtitle: "Streamline your workflow, boost productivity, and achieve more with our innovative platform.",
  ctaButton: "Start Free Trial",
  secondaryButton: "Learn More"
}

export default function App() {
  const { toast } = useToast()
  const [currentSection, setCurrentSection] = useState('home')
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  
  // State for editable content
  const [features, setFeatures] = useState(initialFeatures)
  const [pricingPlans, setPricingPlans] = useState(initialPricingPlans)
  const [testimonials, setTestimonials] = useState(initialTestimonials)
  const [heroContent, setHeroContent] = useState(initialHeroContent)

  useEffect(() => {
    // Load saved content from localStorage
    const savedFeatures = getLocalStorage("features")
    const savedPricingPlans = getLocalStorage("pricingPlans")
    const savedTestimonials = getLocalStorage("testimonials")
    const savedHeroContent = getLocalStorage("heroContent")

    if (savedFeatures) setFeatures(savedFeatures)
    if (savedPricingPlans) setPricingPlans(savedPricingPlans)
    if (savedTestimonials) setTestimonials(savedTestimonials)
    if (savedHeroContent) setHeroContent(savedHeroContent)
  }, [])

  const handleNavigation = (section) => {
    setCurrentSection(section)
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleGetStarted = () => {
    toast({
      title: "Welcome aboard!",
      description: "We're excited to have you get started.",
    })
  }

  const handleFreeTrial = () => {
    toast({
      title: "Free Trial Activated",
      description: "Check your email for next steps.",
    })
  }

  const handleLearnMore = () => {
    handleNavigation('features')
  }

  const toggleAdmin = () => {
    setIsAdmin(!isAdmin)
    toast({
      title: isAdmin ? "Admin Mode Disabled" : "Admin Mode Enabled",
      description: isAdmin ? "Switched to user view" : "You can now edit the content",
    })
  }

  const handleContentUpdate = (newContent) => {
    setFeatures(newContent.features)
    setPricingPlans(newContent.pricingPlans)
    setTestimonials(newContent.testimonials)
    setHeroContent(newContent.heroContent)
    setShowAdminPanel(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Admin Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleAdmin}
          className={`rounded-full ${isAdmin ? 'bg-blue-100' : ''}`}
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      {isAdmin && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-yellow-100 px-4 py-2 rounded-full text-sm">
          Admin Mode
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdminPanel(true)}
            className="ml-2"
          >
            Edit Content
          </Button>
        </div>
      )}

      {showAdminPanel && (
        <AdminPanel
          onClose={() => setShowAdminPanel(false)}
          onUpdate={handleContentUpdate}
        />
      )}

      {/* Rest of your existing JSX code, but using the state variables instead of constants */}
      {/* Header */}
      <header className="container mx-auto px-4 py-6 sticky top-0 bg-white/80 backdrop-blur-sm z-40">
        <nav className="flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text cursor-pointer" onClick={() => handleNavigation('home')}>WebApp</h1>
          <div className="flex gap-4">
            <Button 
              variant="ghost" 
              onClick={() => handleNavigation('features')}
              className="hover:bg-gray-100 active:bg-gray-200"
            >
              Features
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => handleNavigation('pricing')}
              className="hover:bg-gray-100 active:bg-gray-200"
            >
              Pricing
            </Button>
            <Button 
              onClick={handleGetStarted}
              className="hover:bg-blue-600 active:bg-blue-700"
            >
              Get Started
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            {heroContent.title}
            <span className="gradient-text"> WebApp</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {heroContent.subtitle}
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              onClick={handleFreeTrial}
              className="hover:bg-blue-600 active:bg-blue-700 transform active:scale-95 transition-transform"
            >
              {heroContent.ctaButton}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleLearnMore}
              className="hover:bg-gray-100 active:bg-gray-200 transform active:scale-95 transition-transform"
            >
              {heroContent.secondaryButton}
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-gray-600">Experience the difference with our cutting-edge features</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                toast({
                  title: feature.title,
                  description: feature.description,
                })
              }}
            >
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-20 bg-white">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600">Choose the plan that works best for you</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-xl border hover:border-blue-500 transition-all"
            >
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-4xl font-bold mb-4">${plan.price}</p>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <Button 
                className="w-full"
                variant={plan.recommended ? "default" : "outline"}
                onClick={() => {
                  toast({
                    title: `${plan.name} Plan Selected`,
                    description: "Our team will contact you shortly!",
                  })
                }}
              >
                Choose {plan.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20 bg-gray-50">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-gray-600">Don't just take our word for it</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">{testimonial.content}</p>
              <div className="flex items-center gap-4">
                <img className="h-12 w-12 rounded-full" alt={testimonial.name} src="https://images.unsplash.com/photo-1544212408-c711b7c19b92" />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeIn}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join thousands of satisfied users today</p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={handleGetStarted}
            className="hover:bg-white/90 active:bg-white transform active:scale-95 transition-transform"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600">© 2025 WebApp. All rights reserved.</p>
          <div className="flex gap-4">
            <Button 
              variant="ghost"
              onClick={() => {
                toast({
                  title: "Privacy Policy",
                  description: "Our privacy policy page is coming soon.",
                })
              }}
            >
              Privacy Policy
            </Button>
            <Button 
              variant="ghost"
              onClick={() => {
                toast({
                  title: "Terms of Service",
                  description: "Our terms of service page is coming soon.",
                })
              }}
            >
              Terms of Service
            </Button>
            <Button 
              variant="ghost"
              onClick={() => {
                toast({
                  title: "Contact Us",
                  description: "Our team will get back to you shortly.",
                })
              }}
            >
              Contact
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
