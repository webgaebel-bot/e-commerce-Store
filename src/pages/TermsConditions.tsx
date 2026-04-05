import Layout from "@/components/layout/Layout";
import { FileText, Scale, Truck, CreditCard, RefreshCw, AlertCircle } from "lucide-react";

export default function TermsConditions() {
  const lastUpdated = "January 1, 2024";

  return (
    <Layout>
      {/* Header */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="container py-16 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <FileText className="h-8 w-8 text-accent" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Terms & Conditions
            </h1>
            <p className="text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container py-8 pb-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Introduction */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Scale className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-xl font-bold">Agreement to Terms</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using the LUXE website, you agree to be bound by these Terms and Conditions. 
                If you disagree with any part of these terms, you may not access the website or use our services. 
                These terms apply to all visitors, users, and others who access or use our service.
              </p>
            </div>
          </div>

          {/* Account Terms */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-xl font-bold">Account Registration</h2>
            </div>
            <div className="p-6">
              <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                  When you create an account with us, you must provide accurate, complete, and current information. 
                  Failure to do so constitutes a breach of the Terms, which may result in immediate termination 
                  of your account.
                </p>
                <p>
                  You are responsible for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Maintaining the confidentiality of your account password</li>
                  <li>Restricting access to your account</li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized access</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Purchases */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-xl font-bold">Purchases and Payments</h2>
            </div>
            <div className="p-6">
              <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                  By placing an order through our website, you warrant that you are legally capable of entering 
                  into binding contracts and that all information you provide is true and accurate.
                </p>
                <p>
                  <strong>Pricing:</strong> All prices are listed in USD unless otherwise specified. Prices are 
                  subject to change without notice. We reserve the right to modify or discontinue any product 
                  without notice.
                </p>
                <p>
                  <strong>Payment:</strong> We accept various payment methods as indicated at checkout. You agree 
                  to provide current, complete, and accurate purchase and account information for all purchases 
                  made on our website.
                </p>
                <p>
                  <strong>Order Acceptance:</strong> We reserve the right to refuse or cancel any order for any 
                  reason, including but not limited to product availability, errors in product or pricing 
                  information, or suspected fraud.
                </p>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Truck className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-xl font-bold">Shipping and Delivery</h2>
            </div>
            <div className="p-6">
              <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                  Shipping times and costs are estimated and not guaranteed. We are not responsible for delays 
                  caused by carriers, customs, or other circumstances beyond our control.
                </p>
                <p>
                  Risk of loss and title for items purchased pass to you upon delivery of the items to the carrier. 
                  You are responsible for filing any claims with carriers for damaged and/or lost shipments.
                </p>
              </div>
            </div>
          </div>

          {/* Returns */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-xl font-bold">Returns and Refunds</h2>
            </div>
            <div className="p-6">
              <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                  Our return policy allows for returns within 30 days of delivery for most items. Items must be 
                  unused, in original packaging, and in resellable condition.
                </p>
                <p>
                  <strong>Non-Returnable Items:</strong> Certain items cannot be returned, including but not limited 
                  to personalized products, perishable goods, gift cards, and items marked as final sale.
                </p>
                <p>
                  Refunds will be processed within 5-7 business days of receiving the returned item. Original 
                  shipping costs are non-refundable unless the return is due to our error.
                </p>
              </div>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Intellectual Property</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                The website and its original content, features, and functionality are owned by LUXE and are 
                protected by international copyright, trademark, patent, trade secret, and other intellectual 
                property laws. You may not reproduce, distribute, modify, create derivative works of, publicly 
                display, or commercially exploit any part of our service without our prior written consent.
              </p>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Limitation of Liability</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                In no event shall LUXE, nor its directors, employees, partners, agents, suppliers, or affiliates, 
                be liable for any indirect, incidental, special, consequential, or punitive damages, including 
                without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting 
                from your access to or use of or inability to access or use the service.
              </p>
            </div>
          </div>

          {/* Governing Law */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Governing Law</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed and construed in accordance with the laws of the State of New York, 
                United States, without regard to its conflict of law provisions. Our failure to enforce any 
                right or provision of these Terms will not be considered a waiver of those rights.
              </p>
            </div>
          </div>

          {/* Changes */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Changes to Terms</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                If a revision is material, we will try to provide at least 30 days' notice prior to any new 
                terms taking effect. What constitutes a material change will be determined at our sole discretion. 
                By continuing to access or use our service after those revisions become effective, you agree 
                to be bound by the revised terms.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Contact Information</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about these Terms, please contact us:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Email:</strong> legal@luxe.com</li>
                <li><strong>Address:</strong> 123 Design Street, New York, NY 10001</li>
                <li><strong>Phone:</strong> +1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
