"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqData = [
  {
    question: "How does ClinicIQ's accreditation management system work?",
    answer: "Our systematic approach guides you through each step of the accreditation process. The platform provides comprehensive tracking, automated compliance monitoring, and real-time reporting to ensure your organization maintains the highest standards. We integrate seamlessly with your existing workflows while providing clear visibility into all accreditation requirements."
  },
  {
    question: "What healthcare standards does ClinicIQ support?",
    answer: "ClinicIQ supports all major healthcare accreditation standards including NSQHS (National Safety and Quality Health Service Standards), RACGP standards for general practice, ACHS EQuIP guidelines, and ISO 9001 quality management systems. Our platform is regularly updated to reflect the latest regulatory changes and requirements."
  },
  {
    question: "How quickly can we implement ClinicIQ in our organization?",
    answer: "Implementation typically takes 2-4 weeks depending on your organization's size and complexity. Our professional services team provides comprehensive onboarding, data migration assistance, staff training, and ongoing support to ensure a smooth transition. We work closely with your team to minimize disruption to daily operations."
  },
  {
    question: "Is ClinicIQ suitable for different types of healthcare organizations?",
    answer: "Yes, ClinicIQ is designed to scale from small medical practices to large hospital networks. Our flexible platform accommodates various healthcare settings including hospitals, clinics, aged care facilities, mental health services, and specialist practices. The system adapts to your specific workflows and compliance requirements."
  },
  {
    question: "What kind of support and training do you provide?",
    answer: "We offer comprehensive support including initial training, ongoing education, technical support, and regular system updates. Our team of healthcare compliance experts is available to help with questions, best practices, and system optimization. We also provide documentation, video tutorials, and regular webinars."
  },
  {
    question: "How secure is patient and organizational data in ClinicIQ?",
    answer: "Data security is our top priority. ClinicIQ employs enterprise-grade security measures including end-to-end encryption, secure cloud infrastructure, regular security audits, and compliance with Australian Privacy Act and GDPR requirements. All data is stored in Australian data centers with strict access controls and monitoring."
  }
]

export function FAQSection() {
  return (
    <section className="py-16 px-4 bg-slate-50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-body">
            Get answers to common questions about ClinicIQ's accreditation management platform.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqData.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white rounded-lg border border-slate-200 px-6 professional-shadow"
            >
              <AccordionTrigger className="text-left hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4 font-body">
            Still have questions? Our team is here to help.
          </p>
          <a
            href="#contact"
            className="text-blue-600 hover:text-blue-700 font-medium underline underline-offset-4 smooth-transition"
          >
            Contact our experts
          </a>
        </div>
      </div>
    </section>
  )
}