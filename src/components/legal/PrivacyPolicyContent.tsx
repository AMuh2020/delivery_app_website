"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Mail, Phone, MapPin, Calendar } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyContent() {
  const lastUpdated = "July 12, 2025";

  return (
    <div className="min-h-screen bg-background pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Privacy Policy
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how Gbewa collects, uses, and protects your personal information.
          </p>
          <Badge variant="secondary" className="mt-4">
            <Calendar className="w-4 h-4 mr-1" />
            Last updated: {lastUpdated}
          </Badge>
        </div>

        {/* Navigation */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Navigation</h2>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              <a href="#information-collection" className="text-primary hover:underline">1. Information We Collect</a>
              <a href="#information-use" className="text-primary hover:underline">2. How We Use Your Information</a>
              <a href="#information-sharing" className="text-primary hover:underline">3. Information Sharing</a>
              <a href="#data-security" className="text-primary hover:underline">4. Data Security</a>
              <a href="#your-rights" className="text-primary hover:underline">5. Your Rights</a>
              <a href="#cookies" className="text-primary hover:underline">6. Cookies and Tracking</a>
              <a href="#third-party" className="text-primary hover:underline">7. Third-Party Services</a>
              <a href="#contact" className="text-primary hover:underline">8. Contact Us</a>
            </div>
          </CardContent>
        </Card>

        {/* Content Sections */}
        <div className="space-y-8">
          
          {/* Information We Collect */}
          <Card id="information-collection">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">1. Information We Collect</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Personal Information</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>Name, email address, and phone number</li>
                    <li>Delivery addresses and location data</li>
                    <li>Payment information (processed securely through third-party providers)</li>
                    <li>Profile photo and preferences</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Usage Information</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>Order history and preferences</li>
                    <li>App usage patterns and interactions</li>
                    <li>Device information and identifiers</li>
                    <li>Location data for delivery purposes</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Automatically Collected Information</h3>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>IP address and browser information</li>
                    <li>Cookies and similar tracking technologies</li>
                    <li>Analytics data and performance metrics</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card id="information-use">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">2. How We Use Your Information</h2>
              
              <div className="space-y-3">
                <p className="text-muted-foreground">We use your information to:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong>Process and deliver your orders</strong> - Managing your food delivery from restaurant to your door</li>
                  <li><strong>Provide customer support</strong> - Helping you with questions, issues, and feedback</li>
                  <li><strong>Improve our services</strong> - Analyzing usage patterns to enhance user experience</li>
                  <li><strong>Send important notifications</strong> - Order updates, delivery status, and service announcements</li>
                  <li><strong>Personalize your experience</strong> - Recommending restaurants and dishes based on your preferences</li>
                  <li><strong>Ensure platform security</strong> - Preventing fraud and maintaining account safety</li>
                  <li><strong>Comply with legal obligations</strong> - Meeting regulatory requirements and legal processes</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Information Sharing */}
          <Card id="information-sharing">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">3. Information Sharing</h2>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  We may share your information with:
                </p>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Restaurant Partners</h3>
                  <p className="text-muted-foreground">
                    We share order details and delivery information with restaurant partners to fulfill your orders.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Delivery Partners</h3>
                  <p className="text-muted-foreground">
                    Delivery personnel receive necessary information to complete your delivery, including your address and contact information.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Service Providers</h3>
                  <p className="text-muted-foreground">
                    Third-party services that help us operate our platform, including payment processors, analytics providers, and customer support tools.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Legal Requirements</h3>
                  <p className="text-muted-foreground">
                    We may disclose information when required by law, to protect our rights, or to ensure user safety.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card id="data-security">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">4. Data Security</h2>
              
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  We implement industry-standard security measures to protect your information:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Secure payment processing through certified providers</li>
                  <li>Regular security audits and monitoring</li>
                  <li>Access controls and authentication measures</li>
                  <li>Employee training on data protection practices</li>
                </ul>
                <p className="text-muted-foreground text-sm italic">
                  While we strive to protect your information, no method of transmission over the internet is 100% secure.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card id="your-rights">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">5. Your Rights</h2>
              
              <div className="space-y-3">
                <p className="text-muted-foreground">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong>Access your data</strong> - Request a copy of the personal information we hold about you</li>
                  <li><strong>Correct your data</strong> - Update or correct inaccurate information</li>
                  <li><strong>Delete your data</strong> - Request deletion of your personal information (subject to legal requirements)</li>
                  <li><strong>Port your data</strong> - Receive your data in a structured, machine-readable format</li>
                  <li><strong>Restrict processing</strong> - Limit how we use your information in certain circumstances</li>
                  <li><strong>Opt-out</strong> - Unsubscribe from marketing communications at any time</li>
                </ul>
                <p className="text-muted-foreground">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card id="cookies">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">6. Cookies and Tracking Technologies</h2>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  We use cookies and similar technologies to enhance your experience:
                </p>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Essential Cookies</h3>
                  <p className="text-muted-foreground">
                    Required for basic website functionality, such as maintaining your login session and shopping cart.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Performance Cookies</h3>
                  <p className="text-muted-foreground">
                    Help us understand how you use our website to improve performance and user experience.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Marketing Cookies</h3>
                  <p className="text-muted-foreground">
                    Used to deliver relevant advertisements and track campaign effectiveness.
                  </p>
                </div>

                <p className="text-muted-foreground text-sm">
                  You can manage cookie preferences through your browser settings or our cookie consent banner.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Third-Party Services */}
          <Card id="third-party">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">7. Third-Party Services</h2>
              
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  Our service integrates with third-party providers:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  <li><strong>Payment Processors</strong> - Stripe, PayPal for secure payment handling</li>
                  <li><strong>Analytics</strong> - Google Analytics for usage insights</li>
                  <li><strong>Maps and Location</strong> - Google Maps for delivery tracking</li>
                  <li><strong>Push Notifications</strong> - Firebase for order updates</li>
                  <li><strong>Customer Support</strong> - Third-party chat and support tools</li>
                </ul>
                <p className="text-muted-foreground text-sm">
                  These services have their own privacy policies, which we encourage you to review.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card id="contact">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">8. Contact Us</h2>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  If you have questions about this Privacy Policy or want to exercise your rights, contact us:
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-muted-foreground">support@amalgbewa.com</p>
                    </div>
                  </div>

                  {/* <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:col-span-2">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-muted-foreground">
                        Gbewa Inc.<br />
                        123 Technology Street<br />
                        San Francisco, CA 94102<br />
                        United States
                      </p>
                    </div>
                  </div> */}
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    We will respond to your privacy-related inquiries within 30 days of receipt.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Changes to This Privacy Policy</h2>
              
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time. When we make changes:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  <li>We will post the updated policy on this page</li>
                  <li>We will update the &quot;Last updated&quot; date at the top</li>
                  <li>For significant changes, we will notify you via email or in-app notification</li>
                  <li>Your continued use of our service constitutes acceptance of the updated policy</li>
                </ul>
                <p className="text-muted-foreground text-sm">
                  We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
