"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { BookOpen, Mail, HelpCircle } from "lucide-react";

export default function ResourcesPage() {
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

      <div id="resources-hero" data-section="resources-hero">
        <HeroBillboardScroll
          title="Pet Health Resources & Support"
          description="Access our comprehensive library of pet care resources, safety guidelines, and frequently asked questions to help you become a more confident and prepared pet owner."
          tag="Learn & Support"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          buttons={[
            { text: "Chat Assistant", href: "/chat" },
            { text: "Emergency Guide", href: "/emergency" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "floatingGradient" }}
          imageSrc="http://img.b2bpic.net/free-photo/group-diverse-people-cpr-training-class_53876-31182.jpg"
          imageAlt="Pet health education and training resources"
        />
      </div>

      <div id="resources-faq" data-section="resources-faq">
        <FaqBase
          title="Pet Health & Platform Resources"
          description="Get answers to your questions about pet care and how to use our platform effectively"
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "What animals can I get help for?",
              content:
                "We support guidance for dogs, cats, cows, goats, rabbits, horses, and many other common domestic pets. You can also get help for injured stray animals by simply describing the animal and its symptoms in our chat.",
            },
            {
              id: "2",
              title: "How do I know if it's a real emergency?",
              content:
                "Real emergencies include: severe bleeding, difficulty breathing, unconsciousness, seizures, poisoning, severe trauma, inability to move limbs, or signs of shock (pale gums, rapid heartbeat, letharness). When in doubt, contact your veterinarian or emergency vet clinic.",
            },
            {
              id: "3",
              title: "Should I call a vet first or use the chat?",
              content:
                "If you suspect a life-threatening emergency, call your veterinarian or emergency clinic immediately. Use our chat for non-emergency questions, to understand symptoms, or to get initial guidance while arranging veterinary care.",
            },
            {
              id: "4",
              title: "How often should I get my pet vaccinated?",
              content:
                "Vaccination schedules vary by age, species, and lifestyle. Generally: puppies and kittens need 3-4 doses 3-4 weeks apart, then boosters annually or every 3 years depending on the vaccine. Ask your veterinarian for a personalized vaccination plan.",
            },
            {
              id: "5",
              title: "What should I keep in a pet first aid kit?",
              content:
                "Essential items: sterile gauze pads, adhesive bandages, antibiotic ointment, tweezers (for splinters), saline solution, cotton balls, elastic bandage, ice pack, thermometer, and any prescribed medications. Keep a list of emergency vet contact numbers easily accessible.",
            },
            {
              id: "6",
              title: "How can I help an injured stray animal?",
              content:
                "Approach slowly and speak calmly. If the animal is aggressive or very scared, maintain distance and call local animal control or a rescue organization. If it's safe, gently place the animal in a carrier or box. Use our stray helper feature for step-by-step guidance, then locate an emergency vet to check for injury and microchip.",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="resources-contact" data-section="resources-contact">
        <ContactCenter
          tag="Get Updates"
          title="Get Weekly Pet Care Tips"
          description="Subscribe to receive curated pet health advice, seasonal care reminders, and updates about new resources to help your pet live a healthier life."
          tagIcon={Mail}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="We'll send helpful pet care tips weekly. Unsubscribe anytime. Your pet's safety is our priority."
        />
      </div>

      <FooterBaseReveal
        columns={footerColumns}
        copyrightText="© 2025 PetCare AI | Trusted Pet Health Guidance. Not a substitute for professional veterinary care."
      />
    </ThemeProvider>
  );
}