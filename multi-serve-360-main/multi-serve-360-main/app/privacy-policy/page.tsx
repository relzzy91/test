import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, siteConfig } from "@/lib/seo-metadata";

export const metadata = {
  title: pageMetadata.privacy.title,
  description: pageMetadata.privacy.description,
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:opacity-80 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold text-foreground mb-8">
            Privacy Policy
          </h1>

          <div className="space-y-8 text-foreground/80">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                1. Introduction
              </h2>
              <p>
                Multi Serve 360 ("we," "our," or "us") is committed to
                protecting your privacy. This Privacy Policy explains how we
                collect, use, disclose, and otherwise process your personal
                information when you use our website, mobile application, and
                services (collectively, the "Services").
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                2. Information We Collect
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    2.1 Information You Provide
                  </h3>
                  <p>
                    We collect information you voluntarily provide when
                    contacting us, using our services, or creating an account.
                    This includes:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Name, email address, phone number</li>
                    <li>Business information and GST details</li>
                    <li>Financial and transaction information</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    2.2 Information Collected Automatically
                  </h3>
                  <p>
                    When you visit our website, we may collect information
                    automatically, including:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>IP address and device information</li>
                    <li>Browser type and version</li>
                    <li>Pages visited and time spent</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                3. How We Use Your Information
              </h2>
              <p>We use your information to:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send promotional communications (with your consent)</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Comply with legal obligations</li>
                <li>Prevent fraud and enhance security</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                4. Data Security
              </h2>
              <p>
                We implement appropriate technical and organizational measures
                to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. However, no
                method of transmission over the Internet is completely secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                5. Your Rights
              </h2>
              <p>
                Depending on your location, you may have rights including the
                right to access, correct, delete, or port your personal
                information. Contact us to exercise these rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                6. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy or our privacy
                practices, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                <p className="font-semibold">Multi Serve 360</p>
                <p>Email: {siteConfig.email}</p>
                <p>Phone: +91 {siteConfig.phoneNumber}</p>
              </div>
            </section>

            <section className="text-sm text-foreground/60 pt-8 border-t border-border">
              <p>Last Updated: November 2025</p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
