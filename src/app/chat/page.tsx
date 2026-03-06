"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardScroll from "@/components/sections/hero/HeroBillboardScroll";
import FeatureCardNine from "@/components/sections/feature/FeatureCardNine";
import FaqBase from "@/components/sections/faq/FaqBase";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Heart, HelpCircle } from "lucide-react";

export default function ChatPage() {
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

      <div id="chat-hero" data-section="chat-hero">
        <HeroBillboardScroll
          title="Chat with Our Pet Health Assistant"
          description="Ask any question about your pet's health, symptoms, or first aid needs. Get instant, structured guidance available 24/7."
          tag="AI-Powered Pet Care"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            { text: "Start Chat Now", href: "/chat" },
            { text: "View Emergency Guide", href: "/emergency" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "floatingGradient" }}
          imageSrc="http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=3"
          imageAlt="Chat interface for asking pet health questions"
        />
      </div>

      <div id="chat-features" data-section="chat-features">
        <FeatureCardNine
          title="How the Chat Assistant Works"
          description="Simple, effective steps to get the help your pet needs"
          features={[
            {
              id: 1,
              title: "Describe Your Pet's Situation",
              description:
                "Simply tell us about your pet, their symptoms, or the situation they're in. Include as much detail as you're comfortable sharing.",
              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=4",
                imageAlt: "Typing pet health question",
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=5",
                imageAlt: "Submit your question",
              },
            },
            {
              id: 2,
              title: "Get Structured Guidance",
              description:
                "Our AI analyzes the information and provides step-by-step guidance covering possible causes, first aid measures, safe remedies, and veterinary recommendations.",
              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=6",
                imageAlt: "Receiving guidance response",
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/dating-app-chat-interface-template-set_23-2148530299.jpg?_wi=7",
                imageAlt: "Detailed recommendations",
              },
            },
            {
              id: 3,
              title: "Upload Photos for Visual Analysis",
              description:
                "Optionally upload photos of your pet's injury or condition. Our AI analyzes visual symptoms and provides more targeted guidance.",
              phoneOne: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/people-taking-photo-mobile-phone-he-chose-picture-from-gallery-use_1150-51073.jpg?_wi=3",
                imageAlt: "Photo upload interface",
              },
              phoneTwo: {
                imageSrc:
                  "http://img.b2bpic.net/free-vector/people-taking-photo-mobile-phone-he-chose-picture-from-gallery-use_1150-51073.jpg?_wi=4",
                imageAlt: "Photo analysis results",
              },
            },
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="chat-faq" data-section="chat-faq">
        <FaqBase
          title="Chat Assistant FAQ"
          description="Common questions about using our chat feature"
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",
              title: "How quickly will I get a response?",
              content:
                "Our AI responds instantly. You'll receive guidance within seconds of submitting your question, so you can take immediate action if needed.",
            },
            {
              id: "2",
              title: "Can I upload multiple photos?",
              content:
                "Yes, you can upload multiple photos of your pet from different angles. This helps our AI provide more comprehensive visual analysis.",
            },
            {
              id: "3",
              title: "Is the chat available in other languages?",
              content:
                "Currently, our chat is available in English. We are working on adding support for additional languages soon.",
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