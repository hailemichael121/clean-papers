"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MorphicCard } from "@/components/morphic-card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Printer, Scissors, Palette, Package, Clock, Star, ArrowRight, CheckCircle, Phone, Mail, FileText, Truck, Shield } from 'lucide-react'

const services = [
  {
    id: 'printing',
    title: 'Custom Printing Services',
    description: 'Professional printing for all your business needs',
    icon: Printer,
    price: 'Starting from ETB 5 per page',
    features: [
      'Digital & Offset Printing',
      'Large Format Printing',
      'Business Cards & Brochures',
      'Posters & Banners',
      'Book & Magazine Printing'
    ],
    turnaround: '24-48 hours',
    image: '/placeholder.svg?height=300&width=400&text=Custom+Printing'
  },
  {
    id: 'cutting',
    title: 'Paper Cutting & Trimming',
    description: 'Precision cutting services for all paper types',
    icon: Scissors,
    price: 'Starting from ETB 2 per cut',
    features: [
      'Precision Guillotine Cutting',
      'Custom Size Cutting',
      'Bulk Paper Processing',
      'Edge Finishing',
      'Lamination Services'
    ],
    turnaround: '2-4 hours',
    image: '/placeholder.svg?height=300&width=400&text=Paper+Cutting'
  },
  {
    id: 'design',
    title: 'Graphic Design Services',
    description: 'Professional design for print materials',
    icon: Palette,
    price: 'Starting from ETB 500 per design',
    features: [
      'Logo Design',
      'Business Card Design',
      'Brochure & Flyer Design',
      'Poster & Banner Design',
      'Brand Identity Packages'
    ],
    turnaround: '2-5 business days',
    image: '/placeholder.svg?height=300&width=400&text=Graphic+Design'
  },
  {
    id: 'finishing',
    title: 'Finishing & Binding',
    description: 'Professional finishing touches for your prints',
    icon: Package,
    price: 'Starting from ETB 10 per item',
    features: [
      'Perfect Binding',
      'Spiral Binding',
      'Saddle Stitching',
      'Lamination',
      'Embossing & Debossing'
    ],
    turnaround: '4-6 hours',
    image: '/placeholder.svg?height=300&width=400&text=Finishing+Services'
  }
]

const testimonials = [
  {
    name: 'Dawit Alemayehu',
    company: 'Addis Print Solutions',
    service: 'Custom Printing',
    text: 'Their printing quality is exceptional. We use them for all our client projects.',
    rating: 5,
    image: '/placeholder.svg?height=60&width=60&text=DA'
  },
  {
    name: 'Sara Tekle',
    company: 'Modern Graphics',
    service: 'Design Services',
    text: 'The design team understood our vision perfectly. Highly professional work.',
    rating: 5,
    image: '/placeholder.svg?height=60&width=60&text=ST'
  },
  {
    name: 'Michael Haile',
    company: 'Creative Print House',
    service: 'Finishing Services',
    text: 'Fast turnaround and perfect binding quality. Our go-to for finishing work.',
    rating: 5,
    image: '/placeholder.svg?height=60&width=60&text=MH'
  }
]

export default function ServicesPage() {
  const { toast } = useToast()

  const handleServiceRequest = (serviceId: string) => {
    toast({
      title: "Service Request Sent!",
      description: "We'll contact you within 2 hours to discuss your requirements.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
              Professional Services
            </Badge>
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Complete Printing Solutions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From design to delivery, we provide comprehensive printing services 
              to meet all your business needs in Addis Ababa and Hawassa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <MorphicCard className="p-6 text-center">
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Fast Turnaround</h3>
              <p className="text-sm text-muted-foreground">Most services completed within 24-48 hours</p>
            </MorphicCard>
            
            <MorphicCard className="p-6 text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Quality Guaranteed</h3>
              <p className="text-sm text-muted-foreground">100% satisfaction guarantee on all services</p>
            </MorphicCard>
            
            <MorphicCard className="p-6 text-center">
              <Truck className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Free Delivery</h3>
              <p className="text-sm text-muted-foreground">Free delivery for orders over ETB 1,000</p>
            </MorphicCard>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground">Professional printing services tailored to your needs</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <MorphicCard key={service.id} className="p-0 overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={400}
                      height={300}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center mb-3">
                      <service.icon className="h-6 w-6 text-primary mr-3" />
                      <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    
                    <div className="mb-4">
                      <p className="text-lg font-bold text-primary mb-2">{service.price}</p>
                      <p className="text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 inline mr-1" />
                        Turnaround: {service.turnaround}
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-foreground mb-2">What's Included:</h4>
                      <ul className="space-y-1">
                        {service.features.map((feature, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-center">
                            <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex space-x-3">
                      <Button 
                        className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={() => handleServiceRequest(service.id)}
                      >
                        Request Quote
                      </Button>
                      <Link href={`/services/${service.id}`}>
                        <Button variant="outline" size="sm">
                          Learn More
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">Simple steps to get your project completed</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Request Quote',
                description: 'Contact us with your project details and requirements',
                icon: FileText
              },
              {
                step: '02',
                title: 'Get Estimate',
                description: 'Receive detailed quote within 2 hours during business hours',
                icon: Clock
              },
              {
                step: '03',
                title: 'Production',
                description: 'Our team starts working on your project immediately',
                icon: Printer
              },
              {
                step: '04',
                title: 'Delivery',
                description: 'Quality check and delivery to your location',
                icon: Truck
              }
            ].map((step, index) => (
              <MorphicCard key={index} className="p-6 text-center relative">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {step.step}
                </div>
                <step.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Client Success Stories</h2>
            <p className="text-lg text-muted-foreground">What our clients say about our services</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <MorphicCard key={index} className="p-6">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={50}
                    height={50}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    <Badge variant="outline" className="text-xs mt-1">
                      {testimonial.service}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Get a free quote for your printing project today
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/contact">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 px-8">
                <Phone className="h-4 w-4 mr-2" />
                Call Now: +251 937 734 685
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8">
                <Mail className="h-4 w-4 mr-2" />
                Email Quote Request
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-primary-foreground/10 p-4 rounded-lg">
              <h4 className="font-semibold text-primary-foreground mb-2">Addis Ababa Office</h4>
              <p className="text-primary-foreground/80 text-sm">
                Bole Sub City, Near Edna Mall<br/>
                Mon-Fri: 8AM-6PM, Sat: 9AM-4PM
              </p>
            </div>
            <div className="bg-primary-foreground/10 p-4 rounded-lg">
              <h4 className="font-semibold text-primary-foreground mb-2">Hawassa Branch</h4>
              <p className="text-primary-foreground/80 text-sm">
                Tabor Sub City, Industrial Area<br/>
                Mon-Fri: 8AM-6PM, Sat: 9AM-4PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
