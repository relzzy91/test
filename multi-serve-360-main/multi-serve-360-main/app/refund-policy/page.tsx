import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, siteConfig } from "@/lib/seo-metadata";

export const metadata = {
  title: pageMetadata.refund.title,
  description: pageMetadata.refund.description,
};

export default function RefundPolicy() {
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
            Refund Policy
          </h1>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              1. Overview
            </h2>
            <p>
              Multi Serve 360 is committed to your satisfaction. If you are not
              satisfied with our services, we offer a refund policy as outlined
              below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              2. Refund Eligibility
            </h2>
            <p>
              Customers may request a refund within 7 days of the service
              completion date, provided that:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>The service was not started or is incomplete</li>
              <li>A formal written request is submitted to our support team</li>
              <li>The service does not meet the agreed specifications</li>
              <li>Payment was received and documented</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              3. Services Excluded from Refunds
            </h2>
            <p>The following services are non-refundable:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Government filing fees and statutory charges (which are
                non-refundable by law)
              </li>
              <li>Services already rendered and completed</li>
              <li>Subscription services after the first month</li>
              <li>Software licenses and digital products</li>
              <li>Training and consultation services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              4. Refund Process
            </h2>
            <p>To request a refund:</p>
            <ol className="list-decimal pl-6 mt-2 space-y-1">
              <li>
                Submit a written refund request within 7 days of service
                completion
              </li>
              <li>
                Include your order number, service name, and reason for refund
              </li>
              <li>
                Our support team will review your request within 5 business days
              </li>
              <li>
                If approved, the refund will be processed within 10 business
                days
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              5. Refund Method
            </h2>
            <p>
              Approved refunds will be credited back to the original payment
              method used for the transaction. Please allow 7-10 business days
              for the refund to appear in your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              6. Partial Refunds
            </h2>
            <p>
              If you have received partial services, a partial refund may be
              issued based on the proportion of services not rendered or
              completed.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              7. Non-Refundable Items
            </h2>
            <p>
              The following are not eligible for refunds: processing fees,
              convenience charges, and amounts already transferred to government
              or third-party vendors.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              8. Policy Modifications
            </h2>
            <p>
              Multi Serve 360 reserves the right to modify this refund policy at
              any time. Changes will be effective immediately upon posting to
              the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              9. Contact Us
            </h2>
            <div className="mt-4 p-4 bg-primary/10 rounded-lg">
              <p className="font-semibold">For Refund Requests:</p>
              <p>Email: {siteConfig.email}</p>
              <p>Phone: +91 {siteConfig.phoneNumber}</p>
              <p className="text-sm mt-2">
                Please include all relevant order details and documentation
              </p>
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
