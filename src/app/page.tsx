"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import FeatureCardNine from "@/components/sections/feature/FeatureCardNine";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Heart, Zap, TrendingUp, MessageCircle, Mail, Shield, Clock, Lightbulb, Activity, AlertTriangle } from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Chat Assistant", id: "/chat" },
    { name: "Emergency", id: "/emergency" },
    { name: "Resources", id: "/resources" },
  ];

  const footerColumns = [
    {
      title: "Platform",      items: [
        { label: "Chat Assistant", href: "/chat" },
        { label: "Emergency Guide", href: "/emergency" },
        { label: "Image Upload", href: "/chat" },
        { label: "Stray Animal Help", href: "/resources" },
      ],
    },
    {
      title: "Resources",      items: [
        { label: "About Us", href: "/about" },
        { label: "Safety Guidelines", href: "#" },
        { label: "Pet Care Tips", href: "/resources" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Legal",      items: [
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
      background="circleGradient"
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

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Pet Health Guidance, Instantly"
          description="Get safe, easy-to-understand first aid advice for dogs, cats, and other pets. Our AI assistant provides immediate guidance while your veterinarian is being reached."
          tag="AI-Powered Pet Care"
          tagIcon={Clock}
          tagAnimation="slide-up"
          buttons={[
            { text: "Emergency Guide", href: "/emergency" },
            { text: "Start Chat", href: "/chat" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-sad-woman-saying-goodbye-her-old-german-shepherd-professional-male-veterinarian-preparing-ready-put-down-sick-dog_662251-2307.jpg"
          imageAlt="Pet care guidance interface showing a dog and cat with helpful information"
          className="relative z-10"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNine
          title="Powerful Pet Health Features"
          description="Everything you need to help your pet in times of need"
          tag="Core Features"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              id: 1,
              title: "Emergency Detection",              description:
                "Our AI immediately recognizes serious symptoms like heavy bleeding, seizures, or poisoning and prioritizes urgent veterinary care recommendations.",              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-photo/emergency-call-urgent-accidental-hotline-paramedic-concept_53876-125088.jpg?_wi=1",                imageAlt: "Emergency alert interface"
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-photo/emergency-call-urgent-accidental-hotline-paramedic-concept_53876-125088.jpg?_wi=2",                imageAlt: "Emergency priority recommendations"
              },
            },
            {
              id: 2,
              title: "AI Chat Assistant",              description:
                "Ask questions about your pet's symptoms and get structured guidance on possible causes, immediate first aid, safe home remedies, and when to visit a veterinarian.",              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=1",                imageAlt: "Chat interface for pet health questions"
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=2",                imageAlt: "Chat interface response view"
              },
            },
            {
              id: 3,
              title: "Image Upload Analysis",              description:
                "Upload photos of your injured or sick animal for AI-powered analysis. Receive visual symptom assessment and personalized guidance based on what the AI observes.",              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/people-taking-photo-mobile-phone-he-chose-picture-from-gallery-use_1150-51073.jpg?_wi=1",                imageAlt: "Image upload interface"
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/people-taking-photo-mobile-phone-he-chose-picture-from-gallery-use_1150-51073.jpg?_wi=2",                imageAlt: "Image analysis results"
              },
            },
            {
              id: 4,
              title: "Stray Animal Helper",              description:
                "Found an injured stray? Step-by-step guidance on how to safely approach, provide first aid, and connect with local rescue services and veterinarians.",              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-photo/girl-plays-with-domestic-rabbit-street-pet-concept_169016-59297.jpg?_wi=1",                imageAlt: "Stray animal care guidance"
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-photo/girl-plays-with-domestic-rabbit-street-pet-concept_169016-59297.jpg?_wi=2",                imageAlt: "Connecting with rescue services"
              },
            },
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Trusted pet health guidance" },
            { type: "text", content: "trained on veterinary knowledge" },
          ]}
          buttons={[{ text: "Learn More", href: "/about" }]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Newsletter"
          title="Stay Updated on Pet Health Tips"
          description="Subscribe to our newsletter for weekly pet care advice, safety reminders, and updates on new features to help your pets thrive."
          tagIcon={Mail}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe at any time. Your pet's safety is our priority."
        />
      </div>

      <FooterBaseReveal
        columns={footerColumns}
        copyrightText="© 2025 PetCare AI | Trusted Pet Health Guidance. Not a substitute for professional veterinary care."
      />
    </ThemeProvider>
  );
}
