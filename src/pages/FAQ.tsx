import Layout from "@/components/layout/Layout";
import { HelpCircle, Truck, CreditCard, RefreshCw, Package, Shield } from "lucide-react";

export default function FAQ() {
  const faqCategories = [
    {
      icon: Package,
      title: "Orders & Shipping",
      questions: [
        {
          q: "How do I place an order?",
          a: "Browse our products, add items to your cart, and proceed to checkout. You'll need to create an account or sign in to complete your purchase."
        },
        {
          q: "How long does shipping take?",
          a: "Standard shipping takes 5-7 business days. Express shipping (2-3 business days) is available at checkout for an additional fee."
        },
        {
          q: "Do you ship internationally?",
          a: "Yes! We ship to over 25 countries worldwide. International shipping times vary by location, typically 7-14 business days."
        },
        {
          q: "How can I track my order?",
          a: "Once your order ships, you'll receive an email with a tracking number and link. You can also view order status in your account under 'Orders'."
        },
        {
          q: "What if my order hasn't arrived?",
          a: "If your order hasn't arrived within the estimated delivery timeframe, please contact our support team with your order number."
        }
      ]
    },
    {
      icon: RefreshCw,
      title: "Returns & Refunds",
      questions: [
        {
          q: "What is your return policy?",
          a: "We offer a 30-day return policy for all unused items in original packaging. Items must be in resellable condition."
        },
        {
          q: "How do I return an item?",
          a: "Log into your account, go to 'Orders', select the order, and click 'Return Item'. Follow the instructions to generate a return label."
        },
        {
          q: "When will I receive my refund?",
          a: "Refunds are processed within 5-7 business days after we receive your return. The refund will be issued to your original payment method."
        },
        {
          q: "Do you offer exchanges?",
          a: "Yes, we offer exchanges for different sizes or colors of the same item, subject to availability."
        }
      ]
    },
    {
      icon: CreditCard,
      title: "Payment & Pricing",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay."
        },
        {
          q: "Is my payment information secure?",
          a: "Absolutely. We use industry-standard SSL encryption and never store your full credit card details on our servers."
        },
        {
          q: "Do you offer discounts or promo codes?",
          a: "Yes! Sign up for our newsletter to receive exclusive offers. We also run seasonal sales and special promotions."
        },
        {
          q: "Are there any hidden fees?",
          a: "No hidden fees. Shipping costs and any applicable taxes are calculated and displayed at checkout before you complete your purchase."
        }
      ]
    },
    {
      icon: Shield,
      title: "Account & Security",
      questions: [
        {
          q: "Do I need an account to shop?",
          a: "You can browse without an account, but you'll need to sign in to make a purchase and access features like order history and wishlists."
        },
        {
          q: "How do I reset my password?",
          a: "Click 'Forgot Password' on the sign-in page. We'll send you an email with instructions to reset your password."
        },
        {
          q: "How can I update my account information?",
          a: "Log into your account and go to 'Profile' to update your personal information, addresses, and preferences."
        },
        {
          q: "Is my personal information secure?",
          a: "Yes, we take data security seriously. Read our Privacy Policy for detailed information on how we protect your data."
        }
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="container py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="h-8 w-8 text-accent" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Frequently Asked <span className="text-accent">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about orders, shipping, returns, and more.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-8">
          {faqCategories.map((category, catIndex) => (
            <div key={catIndex} className="border rounded-lg overflow-hidden">
              <div className="bg-secondary/50 p-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <category.icon className="h-5 w-5 text-accent" />
                </div>
                <h2 className="font-display text-xl font-bold">{category.title}</h2>
              </div>
              <div className="divide-y">
                {category.questions.map((faq, qIndex) => (
                  <div key={qIndex} className="p-6">
                    <h3 className="font-medium text-lg mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="bg-accent text-accent-foreground py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-accent-foreground/80 mb-8">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center rounded-md bg-background text-foreground px-6 py-3 font-medium hover:bg-background/90 transition-colors"
              >
                Contact Support
              </a>
              <a 
                href="mailto:support@luxe.com" 
                className="inline-flex items-center justify-center rounded-md border border-accent-foreground/30 text-accent-foreground px-6 py-3 font-medium hover:bg-accent-foreground/10 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
