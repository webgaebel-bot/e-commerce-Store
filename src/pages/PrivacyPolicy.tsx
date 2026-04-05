import Layout from "@/components/layout/Layout";
import { Shield, Lock, Eye, FileText, Users, Globe } from "lucide-react";

export default function PrivacyPolicy() {
  const lastUpdated = "January 1, 2024";

  const sections = [
    {
      icon: Eye,
      title: "Information We Collect",
      content: `
        We collect information that you provide directly to us, including:
        
        • Personal identification information (name, email address, phone number)
        • Shipping and billing addresses
        • Payment information (processed securely through our payment partners)
        • Order history and preferences
        • Communications with our customer support
        
        We also automatically collect certain information when you use our website:
        
        • IP address and device information
        • Browser type and operating system
        • Pages visited and time spent on our site
        • Referring website or application
      `
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: `
        We use the information we collect to:
        
        • Process and fulfill your orders
        • Communicate with you about orders, products, and promotions
        • Provide customer support and respond to inquiries
        • Improve our website, products, and services
        • Send marketing communications (with your consent)
        • Prevent fraud and enhance security
        • Comply with legal obligations
      `
    },
    {
      icon: Users,
      title: "Information Sharing",
      content: `
        We do not sell your personal information. We may share your information with:
        
        • Service providers (payment processors, shipping companies, email services)
        • Business partners (with your consent)
        • Legal authorities when required by law
        • In connection with a business transfer or merger
        
        All third-party service providers are contractually obligated to protect your information 
        and use it only for the purposes we specify.
      `
    },
    {
      icon: Globe,
      title: "Data Security",
      content: `
        We implement appropriate technical and organizational measures to protect your personal information:
        
        • SSL/TLS encryption for all data transmission
        • Secure server infrastructure with firewalls
        • Regular security assessments and updates
        • Restricted access to personal information
        • Employee training on data protection
        
        While we strive to protect your information, no method of transmission over the internet 
        is 100% secure. We encourage you to use strong passwords and keep your account information confidential.
      `
    },
    {
      icon: FileText,
      title: "Cookies and Tracking",
      content: `
        We use cookies and similar technologies to:
        
        • Remember your preferences and settings
        • Keep you signed in to your account
        • Understand how you use our website
        • Deliver relevant advertisements
        • Analyze website performance
        
        You can control cookies through your browser settings. Note that disabling cookies may 
        affect the functionality of our website.
      `
    },
    {
      icon: Shield,
      title: "Your Rights",
      content: `
        Depending on your location, you may have the following rights:
        
        • Access your personal information
        • Correct inaccurate information
        • Delete your personal information
        • Object to certain processing activities
        • Withdraw consent for marketing communications
        • Data portability
        
        To exercise these rights, please contact us at privacy@luxe.com or through your account settings.
      `
    }
  ];

  return (
    <Layout>
      {/* Header */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="container py-16 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8 text-accent" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container py-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              At LUXE, we are committed to protecting your privacy. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you visit our website or make a purchase. 
              Please read this privacy policy carefully. By using our services, you agree to the collection 
              and use of information in accordance with this policy.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="container py-8 pb-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="border rounded-lg overflow-hidden">
              <div className="bg-secondary/50 p-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <section.icon className="h-5 w-5 text-accent" />
                </div>
                <h2 className="font-display text-xl font-bold">{section.title}</h2>
              </div>
              <div className="p-6">
                <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </div>
            </div>
          ))}

          {/* Contact Section */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Contact Us</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li><strong>Email:</strong> privacy@luxe.com</li>
                <li><strong>Address:</strong> 123 Design Street, New York, NY 10001</li>
                <li><strong>Phone:</strong> +1 (555) 123-4567</li>
              </ul>
            </div>
          </div>

          {/* Changes Section */}
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-secondary/50 p-6">
              <h2 className="font-display text-xl font-bold">Changes to This Policy</h2>
            </div>
            <div className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by 
                posting the new Privacy Policy on this page and updating the "Last updated" date. 
                You are advised to review this Privacy Policy periodically for any changes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
