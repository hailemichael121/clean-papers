"use client"

import { useParams } from 'next/navigation'
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MorphicCard } from "@/components/morphic-card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { useState } from 'react'
import { ArrowLeft, CheckCircle, Clock, Star, Send, Printer, Scissors, Palette, Package } from 'lucide-react'

const serviceDetails = {
  printing: {
    title: 'Custom Printing Services',
    description: 'Professional digital and offset printing for all your business needs',
    icon: Printer,
    basePrice: 5,
    gallery: [
      '/placeholder.svg?height=300&width=400&text=Business+Cards',
      '/placeholder.svg?height=300&width=400&text=Brochures',
      '/placeholder.svg?height=300&width=400&text=Posters',
      '/placeholder.svg?height=300&width=400&text=Banners'
    ],
    packages: [
      {
        name: 'Basic Package',
        price: 500,
        features: ['Up to 100 copies', 'Standard paper', 'Black & white', '24-hour turnaround']
      },
      {
        name: 'Professional Package',
        price: 1200,
        features: ['Up to 500 copies', 'Premium paper', 'Full color', '12-hour turnaround', 'Design consultation']
      },
      {
        name: 'Enterprise Package',
        price: 2500,
        features: ['Unlimited copies', 'Premium materials', 'Full color + finishing', 'Same-day delivery', 'Dedicated support']
      }
    ]
  },
  cutting: {
    title: 'Paper Cutting & Trimming',
    description: 'Precision cutting services for all paper types and sizes',
    icon: Scissors,
    basePrice: 2,
    gallery: [
      '/placeholder.svg?height=300&width=400&text=Precision+Cutting',
      '/placeholder.svg?height=300&width=400&text=Custom+Sizes',
      '/placeholder.svg?height=300&width=400&text=Bulk+Processing',
      '/placeholder.svg?height=300&width=400&text=Edge+Finishing'
    ],
    packages: [
      {
        name: 'Basic Cutting',
        price: 200,
        features: ['Up to 100 sheets', 'Standard sizes', 'Clean cuts', '2-hour turnaround']
      },
      {
        name: 'Professional Cutting',
        price: 500,
        features: ['Up to 500 sheets', 'Custom sizes', 'Precision cuts', '1-hour turnaround', 'Edge finishing']
      },
      {
        name: 'Bulk Processing',
        price: 1000,
        features: ['Unlimited sheets', 'Any size', 'Industrial cutting', 'Same-day service', 'Quality guarantee']
      }
    ]
  },
  design: {
    title: 'Graphic Design Services',
    description: 'Professional design services for all your print materials',
    icon: Palette,
    basePrice: 500,
    gallery: [
      '/placeholder.svg?height=300&width=400&text=Logo+Design',
      '/placeholder.svg?height=300&width=400&text=Business+Cards',
      '/placeholder.svg?height=300&width=400&text=Brochure+Design',
      '/placeholder.svg?height=300&width=400&text=Brand+Identity'
    ],
    packages: [
      {
        name: 'Basic Design',
        price: 500,
        features: ['1 design concept', '2 revisions', 'Standard formats', '3-day delivery']
      },
      {
        name: 'Professional Design',
        price: 1500,
        features: ['3 design concepts', '5 revisions', 'Multiple formats', '2-day delivery', 'Brand consultation']
      },
      {
        name: 'Premium Design',
        price: 3000,
        features: ['Unlimited concepts', 'Unlimited revisions', 'All formats', '24-hour delivery', 'Full brand package']
      }
    ]
  },
  finishing: {
    title: 'Finishing & Binding Services',
    description: 'Professional finishing touches for your printed materials',
    icon: Package,
    basePrice: 10,
    gallery: [
      '/placeholder.svg?height=300&width=400&text=Perfect+Binding',
      '/placeholder.svg?height=300&width=400&text=Spiral+Binding',
      '/placeholder.svg?height=300&width=400&text=Lamination',
      '/placeholder.svg?height=300&width=400&text=Embossing'
    ],
    packages: [
      {
        name: 'Basic Finishing',
        price: 300,
        features: ['Basic binding', 'Standard materials', 'Up to 50 pages', '4-hour turnaround']
      },
      {
        name: 'Professional Finishing',
        price: 800,
        features: ['Premium binding', 'Quality materials', 'Up to 200 pages', '2-hour turnaround', 'Lamination included']
      },
      {
        name: 'Deluxe Finishing',
        price: 1500,
        features: ['Luxury binding', 'Premium materials', 'Unlimited pages', '1-hour turnaround', 'All finishing options']
      }
    ]
  }
}

export default function ServiceDetailPage() {
  const params = useParams()
  const { toast } = useToast()
  const [selectedPackage, setSelectedPackage] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    quantity: '',
    deadline: ''
  })

  const serviceId = params.service as string
  const service = serviceDetails[serviceId as keyof typeof serviceDetails]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Quote Request Sent!",
      description: "We'll contact you within 2 hours with a detailed quote.",
    })
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      quantity: '',
      deadline: ''
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h1>
          <Link href="/services">
            <Button>Back to Services</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-8 px-4 border-b border-border">
        <div className="container mx-auto max-w-6xl">
          <Link href="/services">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Services
            </Button>
          </Link>
          
          <div className="flex items-center mb-4">
            <service.icon className="h-8 w-8 text-primary mr-4" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">{service.title}</h1>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          </div>
          
          <Badge className="bg-primary/10 text-primary">
            Starting from ETB {service.basePrice}
          </Badge>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <MorphicCard className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Our Work</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {service.gallery.map((image, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${service.title} example ${index + 1}`}
                      width={400}
                      height={300}
                      className="rounded-lg object-cover w-full h-48 group-hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>
            </MorphicCard>

            {/* Packages */}
            <MorphicCard className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Service Packages</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {service.packages.map((pkg, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedPackage === index
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedPackage(index)}
                  >
                    <h3 className="font-bold text-foreground mb-2">{pkg.name}</h3>
                    <div className="text-2xl font-bold text-primary mb-4">
                      ETB {pkg.price.toLocaleString()}
                    </div>
                    <ul className="space-y-2">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </MorphicCard>

            {/* Process */}
            <MorphicCard className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">Our Process</h2>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { step: '1', title: 'Consultation', desc: 'Discuss your requirements' },
                  { step: '2', title: 'Quote', desc: 'Receive detailed pricing' },
                  { step: '3', title: 'Production', desc: 'We start working on your project' },
                  { step: '4', title: 'Delivery', desc: 'Quality check and delivery' }
                ].map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                      {step.step}
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                ))}
              </div>
            </MorphicCard>
          </div>

          {/* Sidebar - Quote Form */}
          <div className="space-y-6">
            <MorphicCard className="p-6 sticky top-4">
              <h3 className="text-xl font-bold text-foreground mb-4">Get a Quote</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Full Name *
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Email *
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Phone *
                  </label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+251 9XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Quantity
                  </label>
                  <Input
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    placeholder="How many items?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Deadline
                  </label>
                  <Input
                    name="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Project Details
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your project requirements..."
                    className="min-h-[100px]"
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Send className="h-4 w-4 mr-2" />
                  Request Quote
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                  <Clock className="h-4 w-4 mr-2" />
                  Response time: 2 hours
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Star className="h-4 w-4 mr-2" />
                  100% satisfaction guarantee
                </div>
              </div>
            </MorphicCard>

            {/* Contact Info */}
            <MorphicCard className="p-6">
              <h4 className="font-semibold text-foreground mb-4">Need Help?</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-foreground">Phone:</span>
                  <p className="text-muted-foreground">+251 937 734 685</p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Email:</span>
                  <p className="text-muted-foreground">services@cleanpapers.et</p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Hours:</span>
                  <p className="text-muted-foreground">Mon-Fri: 8AM-6PM</p>
                </div>
              </div>
            </MorphicCard>
          </div>
        </div>
      </div>
    </div>
  )
}
