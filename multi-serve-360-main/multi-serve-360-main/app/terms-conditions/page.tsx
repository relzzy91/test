import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, siteConfig } from "@/lib/seo-metadata";

export const metadata = {
  title: pageMetadata.terms.title,
  description: pageMetadata.terms.description,
};

export default function TermsConditions() {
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

        <div className="space-y-8 text-foreground/80">
          <h1 className="text-4xl font-bold text-foreground mb-8">
            Terms & Conditions
          </h1>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using Multi Serve 360's website and services, you
              accept and agree to be bound by the terms and provisions of this
              agreement. If you do not agree to abide by the above, please do
              not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              2. License Grant
            </h2>
            <p>
              Multi Serve 360 grants you a limited, non-exclusive,
              non-transferable license to use the content on the website for
              personal, non-commercial purposes only. Any reproduction,
              modification, distribution, or transmission of the content is
              prohibited without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              3. Service Description
            </h2>
            <p>
              Multi Serve 360 provides GST compliance, software
              solutions, government services, financial insurance, marketing,
              and web services. We strive to provide accurate information but do
              not guarantee the completeness or accuracy of all services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              4. User Responsibilities
            </h2>
            <p>You agree to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Provide accurate and complete information</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Use services in compliance with all applicable laws</li>
              <li>
                Not engage in any activity that disrupts or interferes with the
                services
              </li>
              <li>Not attempt to gain unauthorized access to systems</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              5. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, Multi Serve 360 shall not
              be liable for any indirect, incidental, special, or consequential
              damages arising from your use of or inability to use the services,
              even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              6. Disclaimer of Warranties
            </h2>
            <p>
              The services are provided on an "as is" and "as available" basis.
              Multi Serve 360 disclaims all warranties, express or implied,
              including but not limited to warranties of merchantability,
              fitness for a particular purpose, and non-infringement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              7. Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless Multi Serve 360, its
              officers, directors, employees, and agents from any claims,
              damages, losses, or expenses arising from your use of the services
              or violation of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              8. Governing Law
            </h2>
            <p>
              These Terms & Conditions are governed by the laws of India and
              subject to the exclusive jurisdiction of the courts in India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              9. Contact Information
            </h2>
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
    </main>
  );
}
