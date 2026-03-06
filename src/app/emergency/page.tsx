"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import FaqBase from "@/components/sections/faq/FaqBase";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { AlertTriangle, HelpCircle } from "lucide-react";

export default function EmergencyPage() {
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

      <div id="emergency-hero" data-section="emergency-hero">
        <HeroBillboardScroll
          title="Emergency First Aid Guide"
          description="Quick reference guide for common pet emergencies. Learn how to recognize critical symptoms and provide immediate first aid while reaching a veterinarian."
          tag="Emergency Response"
          tagIcon={AlertTriangle}
          tagAnimation="slide-up"
          buttons={[
            { text: "Chat with Assistant", href: "/chat" },
            { text: "Back to Home", href: "/" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "floatingGradient" }}
          imageSrc="http://img.b2bpic.net/free-photo/emergency-call-urgent-accidental-hotline-paramedic-concept_53876-125088.jpg?_wi=3"
          imageAlt="Emergency first aid guidance and response protocols"
        />
      </div>

      <div id="emergency-metrics" data-section="emergency-metrics">
        <MetricCardTwo
          title="Common Pet Emergencies"
          description="Know when to seek immediate veterinary care"
          metrics={[
            {
              id: "1",
              value: "Heavy Bleeding",
              description: "Apply pressure with clean cloth, seek vet immediately",
            },
            {
              id: "2",
              value: "Seizures",
              description: "Move pet away from hazards, time the episode, contact vet",
            },
            {
              id: "3",
              value: "Choking",
              description: "Check airway, perform Heimlich if trained, rush to vet",
            },
            {
              id: "4",
              value: "Poisoning",
              description: "Remove source, identify poison if possible, call vet urgently",
            },
          ]}
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="emergency-faq" data-section="emergency-faq">
        <FaqBase
          title="Emergency First Aid Questions"
          description="Learn how to handle pet emergencies safely"
          tag="Emergency Help"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "What should I do if my pet is bleeding heavily?",
              content:
                "Apply firm, direct pressure to the wound with a clean cloth or gauze. Maintain pressure for 5-10 minutes without lifting to check. If bleeding doesn't stop, apply a second layer without removing the first. Seek veterinary care immediately. Do not use a tourniquet unless you're trained.",
            },
            {
              id: "2",
              title: "My pet is having a seizure. What do I do?",
              content:
                "Stay calm and ensure your pet is in a safe space away from stairs and hard objects. Do not restrain them or put anything in their mouth. Note the time and duration of the seizure. After it ends, keep them quiet and warm. Contact your veterinarian immediately, as seizures require urgent evaluation.",
            },
            {
              id: "3",
              title: "I think my pet has been poisoned. What's the first step?",
              content:
                "If possible, identify what your pet ingested (poison, plant, food, chemical, etc.). Keep the container or package if available. Do not induce vomiting unless directed by your vet—some substances cause more damage coming back up. Call your veterinarian or animal poison control immediately with information.",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <FooterBaseReveal
        columns={footerColumns}
        copyrightText="© 2025 PetCare AI | Trusted Pet Health Guidance. Not a substitute for professional veterinary care."
      />
    </ThemeProvider>
  );
}