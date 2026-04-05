import Layout from "@/components/layout/Layout";
import { Truck, Package, RefreshCw, Clock, MapPin, CreditCard, HelpCircle, CheckCircle } from "lucide-react";

export default function ShippingReturns() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="container py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Truck className="h-8 w-8 text-accent" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Shipping & <span className="text-accent">Returns</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about delivery and returns.
            </p>
          </div>
        </div>
      </section>

      {/* Shipping Section */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Package className="h-5 w-5 text-accent" />
            </div>
            <h2 className="font-display text-3xl font-bold">Shipping Information</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Truck,
                title: "Standard Shipping",
                price: "FREE",
                time: "5-7 business days",
                description: "Free on all orders over $50. $5.99 for orders under $50."
              },
              {
                icon: Clock,
                title: "Express Shipping",
                price: "$12.99",
                time: "2-3 business days",
                description: "Faster delivery for when you need it sooner."
              },
              {
                icon: MapPin,
                title: "International",
                price: "From $15.99",
                time: "7-14 business days",
                description: "We ship to 25+ countries worldwide."
              }
            ].map((option, index) => (
              <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <option.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{option.title}</h3>
                <p className="text-2xl font-bold text-accent mb-1">{option.price}</p>
                <p className="text-sm font-medium mb-2">{option.time}</p>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </div>
            ))}
          </div>

          {/* Shipping Process */}
          <div className="border rounded-lg p-6 md:p-8">
            <h3 className="font-display text-xl font-bold mb-6">How Shipping Works</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: "1", title: "Order Placed", description: "We receive your order and start processing" },
                { step: "2", title: "Processing", description: "Order is packed and prepared for shipment" },
                { step: "3", title: "Shipped", description: "Package leaves our warehouse with tracking" },
                { step: "4", title: "Delivered", description: "Package arrives at your address" }
              ].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                    {step.step}
                  </div>
                  <h4 className="font-medium mb-1">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Returns Section */}
      <section className="bg-secondary/50 py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-3xl font-bold">Returns & Exchanges</h2>
            </div>

            {/* Return Policy Highlights */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: CheckCircle,
                  title: "30-Day Returns",
                  description: "Return any unused item within 30 days of delivery for a full refund."
                },
                {
                  icon: CreditCard,
                  title: "Free Returns",
                  description: "We provide free return shipping labels for all eligible returns."
                },
                {
                  icon: HelpCircle,
                  title: "Easy Process",
                  description: "Simple online return process through your account."
                }
              ].map((feature, index) => (
                <div key={index} className="bg-background rounded-lg p-6">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Return Process */}
            <div className="bg-background rounded-lg p-6 md:p-8">
              <h3 className="font-display text-xl font-bold mb-6">How to Return an Item</h3>
              <div className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "Initiate Return",
                    description: "Log into your account, go to 'Orders', and click 'Return Item' next to the order you want to return."
                  },
                  {
                    step: "2",
                    title: "Select Items",
                    description: "Choose which items you'd like to return and provide a reason for the return."
                  },
                  {
                    step: "3",
                    title: "Print Label",
                    description: "Download and print your prepaid return shipping label."
                  },
                  {
                    step: "4",
                    title: "Package & Ship",
                    description: "Pack the item(s) securely with all original packaging and tags, attach the label, and drop off at any authorized location."
                  },
                  {
                    step: "5",
                    title: "Receive Refund",
                    description: "Once we receive and inspect your return, we'll process your refund within 5-7 business days."
                  }
                ].map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Return Conditions */}
            <div className="mt-8 bg-background rounded-lg p-6">
              <h3 className="font-display text-lg font-bold mb-4">Return Conditions</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium mb-2 text-green-600">✓ Items can be returned if:</p>
                  <ul className="text-muted-foreground space-y-1 list-disc pl-5">
                    <li>Within 30 days of delivery</li>
                    <li>Unused and in original condition</li>
                    <li>In original packaging with all tags</li>
                    <li>Include all accessories and documentation</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium mb-2 text-red-600">✗ Items cannot be returned if:</p>
                  <ul className="text-muted-foreground space-y-1 list-disc pl-5">
                    <li>Personalized or custom-made items</li>
                    <li>Perishable goods</li>
                    <li>Gift cards</li>
                    <li>Items marked as final sale</li>
                    <li>Intimate apparel (for hygiene reasons)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl font-bold mb-4">Need Help?</h2>
          <p className="text-muted-foreground mb-6">
            Have questions about shipping or returns? Our customer support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center rounded-md bg-accent text-accent-foreground px-6 py-3 font-medium hover:bg-accent/90 transition-colors"
            >
              Contact Support
            </a>
            <a 
              href="/faq" 
              className="inline-flex items-center justify-center rounded-md border px-6 py-3 font-medium hover:bg-secondary transition-colors"
            >
              View FAQs
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
