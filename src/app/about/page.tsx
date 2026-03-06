"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Heart, MessageCircle } from "lucide-react";

export default function AboutPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Chat Assistant", id: "/chat" },
    { name: "Emergency", id: "/emergency" },
    { name: "Resources", id: "/resources" },
  ];

  const footerColumns = [
    {
      title: "Platform",
      items: [
        { label: "Chat Assistant", href: "/chat" },
        { label: "Emergency Guide", href: "/emergency" },
        { label: "Image Upload", href: "/chat" },
        { label: "Stray Animal Help", href: "/resources" },
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Safety Guidelines", href: "#" },
        { label: "Pet Care Tips", href: "/resources" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Contact Support", href: "#" },
        { label: "Disclaimer", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="smallMedium"
      sizing="largeSmall"
      background="floatingGradient"
      cardStyle="outline"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="PetCare AI"
          navItems={navItems}
          button={{ text: "Get Started", href: "/chat" }}
          animateOnLoad={true}
        />
      </div>

      <div id="about-hero" data-section="about-hero">
        <HeroBillboardScroll
          title="About PetCare AI"
          description="We believe every pet owner deserves access to reliable, safe guidance during emergencies. Our mission is to empower pet owners with knowledge and tools to provide better first aid care while maintaining the importance of professional veterinary support."
          tag="Our Mission"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            { text: "Start Chat", href: "/chat" },
            { text: "See Our Impact", href: "/" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "floatingGradient" }}
          imageSrc="http://img.b2bpic.net/free-photo/doctor-asking-client-from-queue_329181-10374.jpg"
          imageAlt="Professional veterinary care and trusted pet health guidance"
        />
      </div>

      <div id="about-values" data-section="about-values">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Built on veterinary expertise," },
            { type: "text", content: "designed for compassionate pet owners" },
          ]}
          buttons={[{ text: "Learn Our Safety Standards", href: "#" }]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-testimonials" data-section="about-testimonials">
        <TestimonialCardTwo
          title="Trusted by Pet Professionals"
          description="Veterinarians and animal care professionals recommend our platform"
          tag="Professional Endorsements"
          tagIcon={MessageCircle}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Dr. Jennifer Martinez",
              role: "Licensed Veterinarian",
              testimonial:
                "I recommend this platform to my clients. It provides accurate first aid guidance that helps owners respond appropriately before reaching our clinic. It's a valuable tool that respects the importance of professional veterinary care.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/experienced-florist-holding-dog-smiles_23-2148435668.jpg?_wi=2",
              imageAlt: "Dr. Jennifer Martinez, veterinarian",
            },
            {
              id: "2",
              name: "Thomas Lee",
              role: "Animal Rescue Director",
              testimonial:
                "Our rescue organization uses PetCare AI for initial assessment of injured animals. The emergency detection feature has helped us prioritize which animals need immediate critical care. It's an invaluable resource.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/woman-showing-ok-sign_23-2148990150.jpg?_wi=2",
              imageAlt: "Thomas Lee, animal rescue director",
            },
            {
              id: "3",
              name: "Dr. Priya Sharma",
              role: "Veterinary Surgeon",
              testimonial:
                "The platform's commitment to safety and accuracy is commendable. It never tries to replace veterinary diagnosis but instead empowers owners to provide better immediate care. That's exactly what's needed.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/smiling-middle-aged-attractive-woman-showing-thumb-up-outdoors_1262-12526.jpg?_wi=2",
              imageAlt: "Dr. Priya Sharma, veterinary surgeon",
            },
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <FooterBaseReveal
        columns={footerColumns}
        copyrightText="© 2025 PetCare AI | Trusted Pet Health Guidance. Not a substitute for professional veterinary care."
      />
    </ThemeProvider>
  );
}