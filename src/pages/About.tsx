import Layout from "@/components/layout/Layout";
import { Truck, Shield, Heart, Award, Users, Globe } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We put our customers at the heart of everything we do, ensuring exceptional service and satisfaction."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Every product undergoes rigorous quality checks to meet our high standards before reaching you."
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "We partner with reliable logistics providers to ensure your orders arrive quickly and safely."
    },
    {
      icon: Award,
      title: "Premium Selection",
      description: "Curated collections featuring only the finest products from trusted brands and artisans."
    }
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "10K+", label: "Products" },
    { number: "100+", label: "Brands" },
    { number: "25+", label: "Countries" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="container py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-6">
              About <span className="text-accent">LUXE</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Redefining modern lifestyle through curated collections since 2020.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="container py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                LUXE was born from a simple belief: that everyone deserves access to thoughtfully crafted products 
                that blend form and function. What started as a small curation project in 2020 has grown into 
                a global destination for modern lifestyle essentials.
              </p>
              <p>
                Our team of passionate curators scours the world to bring you products that not only look beautiful 
                but are built to last. From minimalist home décor to cutting-edge tech accessories, every item 
                in our collection has been handpicked with care.
              </p>
              <p>
                Today, LUXE serves customers across 25+ countries, but our mission remains the same: to make 
                exceptional design accessible to all.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-secondary">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
                alt="LUXE Office" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-secondary/50 py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-display text-4xl md:text-5xl font-bold text-accent">{stat.number}</p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-bold mb-4">Our Values</h2>
          <p className="text-muted-foreground">
            The principles that guide everything we do at LUXE.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <value.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground">
            The passionate individuals behind LUXE.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Sarah Johnson", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" },
            { name: "Michael Chen", role: "Head of Curation", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" },
            { name: "Emily Rodriguez", role: "Customer Experience", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80" }
          ].map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 bg-secondary">
                <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
              </div>
              <h3 className="font-display text-lg font-bold">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-accent-foreground py-16">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Join the LUXE Family</h2>
          <p className="text-accent-foreground/80 max-w-xl mx-auto mb-8">
            Discover curated collections that elevate your everyday life. Start shopping today.
          </p>
          <a 
            href="/search" 
            className="inline-flex items-center justify-center rounded-md bg-background text-foreground px-6 py-3 font-medium hover:bg-background/90 transition-colors"
          >
            Start Shopping
          </a>
        </div>
      </section>
    </Layout>
  );
}
