"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MorphicCard } from "@/components/morphic-card";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { toast } = useToast();

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xanblkvj";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description:
            "Thank you for contacting us. We'll get back to you within 24 hours.",
          status: "success",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        const data = await response.json();
        toast({
          title: "Submission Error",
          description:
            data?.error ||
            "There was a problem sending your message. Please try again later.",
          status: "error",
        });
      }
    } catch (error) {
      toast({
        title: "Network Error",
        description:
          "Unable to send message at this time. Please try again later.",
        status: "error",
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              We're here to help with all your printing supply needs across
              Ethiopia
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <MorphicCard className="p-8">
              <div className="flex items-center mb-6">
                <MessageSquare className="h-6 w-6 text-primary mr-3" />
                <h2 className="text-2xl font-bold text-foreground">
                  Send us a Message
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-border"
                      placeholder="Your full name"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="border-border"
                      placeholder="+251 9XX XXX XXX"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border-border"
                    placeholder="your.email@example.com"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="border-border"
                    placeholder="How can we help you?"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="border-border min-h-[120px]"
                    placeholder="Tell us about your requirements, questions, or how we can assist you..."
                    disabled={isSubmitting}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </MorphicCard>

            {/* Contact Information */}
            <div className="space-y-6">
              <MorphicCard className="p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">
                    Our Locations
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">
                      Addis Ababa Branch (Head Office)
                    </h4>
                    <p className="text-muted-foreground">
                      Bole Sub City, Woreda 03
                    </p>
                    <p className="text-muted-foreground">
                      Near Edna Mall, Addis Ababa
                    </p>
                    <p className="text-muted-foreground">Ethiopia</p>
                  </div>

                  <div className="border-l-4 border-secondary pl-4">
                    <h4 className="font-semibold text-foreground">
                      Hawassa Branch
                    </h4>
                    <p className="text-muted-foreground">Tabor Sub City</p>
                    <p className="text-muted-foreground">
                      Industrial Area, Hawassa
                    </p>
                    <p className="text-muted-foreground">SNNPR, Ethiopia</p>
                  </div>
                </div>
              </MorphicCard>

              <MorphicCard className="p-6">
                <div className="flex items-center mb-4">
                  <Phone className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">
                    Phone & WhatsApp
                  </h3>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center">
                    <span className="font-medium text-foreground">
                      Main Line:
                    </span>
                    <span className="ml-2 text-muted-foreground">
                      +251 937 734 685
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium text-foreground">
                      WhatsApp:
                    </span>
                    <span className="ml-2 text-muted-foreground">
                      +251 937 734 685
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Available Monday - Saturday, 8:00 AM - 6:00 PM EAT
                  </p>
                </div>
              </MorphicCard>

              <MorphicCard className="p-6">
                <div className="flex items-center mb-4">
                  <Mail className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">
                    Email Addresses
                  </h3>
                </div>

                <div className="space-y-2">
                  <div>
                    <span className="font-medium text-foreground">
                      General Inquiries:
                    </span>
                    <p className="text-muted-foreground">info@cleanpapers.et</p>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">
                      B2B & Bulk Orders:
                    </span>
                    <p className="text-muted-foreground">b2b@cleanpapers.et</p>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">
                      CEO Direct:
                    </span>
                    <p className="text-muted-foreground">
                      yihunaaashe@gmail.com
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">
                      Support:
                    </span>
                    <p className="text-muted-foreground">
                      support@cleanpapers.et
                    </p>
                  </div>
                </div>
              </MorphicCard>

              <MorphicCard className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold text-foreground">
                    Business Hours
                  </h3>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-foreground">Monday - Friday:</span>
                    <span className="text-muted-foreground">
                      8:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground">Saturday:</span>
                    <span className="text-muted-foreground">
                      9:00 AM - 4:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground">Sunday:</span>
                    <span className="text-muted-foreground">Closed</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    Emergency orders available 24/7 via WhatsApp
                  </p>
                </div>
              </MorphicCard>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Find Us</h2>
            <p className="text-lg text-muted-foreground">
              Visit our showrooms in Addis Ababa and Hawassa
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <MorphicCard className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Addis Ababa Branch
              </h3>
              <div
                className="rounded-lg overflow-hidden mb-4"
                style={{ height: "250px" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31525.26958483241!2d38.74869847910158!3d9.003518700000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85a83cd0eff3%3A0x3618b9019ba177fa!2z4Ymm4YiMIOGKreGNjeGIiCDhiqjhibDhiJsg4YuI4Yio4YuzIDMg4Yqg4Yi14Ymw4Yuz4Yuw4YitIOGMvS_hiaThibUgLyBCb2xlIFN1YiBjaXR5IFdlcmVkYSAzIEFkbWluaXN0cmF0aW9uIE9mZmljZQ!5e0!3m2!1sen!2set!4v1754699517527!5m2!1sen!2set"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Addis Ababa Location Map"
                />
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-foreground font-medium">
                  Head Office & Main Warehouse
                </p>
                <p className="text-muted-foreground">
                  Bole Sub City, Woreda 03, Near Edna Mall
                </p>
                <p className="text-muted-foreground">
                  Full product range available
                </p>
                <p className="text-muted-foreground">Parking available</p>
              </div>
            </MorphicCard>

            <MorphicCard className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Hawassa Branch
              </h3>
              <div
                className="rounded-lg overflow-hidden mb-4"
                style={{ height: "250px" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.7415371251486!2d38.472710775220946!3d7.039632116949926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17b14567c8ac15fb%3A0xeb35cd6159f6fce6!2sTabor%20sub%20city!5e0!3m2!1sen!2set!4v1754699434282!5m2!1sen!2set"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hawassa Location Map"
                />
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-foreground font-medium">
                  Regional Office & Distribution Center
                </p>
                <p className="text-muted-foreground">
                  Tabor Sub City, Industrial Area
                </p>
                <p className="text-muted-foreground">
                  Serving Southern Ethiopia
                </p>
                <p className="text-muted-foreground">
                  Bulk orders & B2B services
                </p>
              </div>
            </MorphicCard>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Quick answers to common questions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "What are your delivery areas?",
                answer:
                  "We deliver across Ethiopia, with same-day delivery in Addis Ababa and next-day delivery to Hawassa and surrounding areas.",
              },
              {
                question: "Do you offer bulk discounts?",
                answer:
                  "Yes! We offer tiered pricing with discounts up to 30% for bulk orders. Contact our B2B team for custom quotes.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept cash, bank transfers, mobile money (M-Birr, HelloCash), and offer credit terms for qualified B2B customers.",
              },
              {
                question: "Can I get product samples?",
                answer:
                  "We offer sample packs for most paper types. Contact us to request samples for your specific needs.",
              },
              {
                question: "Do you provide technical support?",
                answer:
                  "Yes, our technical team can help you choose the right products for your printing requirements and troubleshoot any issues.",
              },
              {
                question: "What's your return policy?",
                answer:
                  "We offer a 30-day return policy for unused products in original packaging. Quality issues are replaced immediately.",
              },
            ].map((faq, index) => (
              <MorphicCard key={index} className="p-6">
                <h4 className="font-semibold text-foreground mb-2">
                  {faq.question}
                </h4>
                <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
