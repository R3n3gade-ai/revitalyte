import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Are the peptides in a powder form?",
    answer:
      "Yes, all peptides are provided in lyophilized (freeze-dried) powder form to ensure maximum stability and shelf life. They must be reconstituted with bacteriostatic water before use.",
  },
  {
    question: "Are peptides legal?",
    answer:
      "Peptides are legal for research purposes. Our products are sold strictly for laboratory research and are not intended for human consumption. Please check your local regulations regarding peptide research.",
  },
  {
    question: "What are the benefits of peptides?",
    answer:
      "Research suggests peptides may support various biological processes including tissue repair, cognitive function, metabolic health, and cellular regeneration. Specific benefits vary by peptide type and are subject to ongoing research.",
  },
  {
    question: "How do I store peptides?",
    answer:
      "Unreconstituted peptides should be stored in a freezer at -20°C or colder. Once reconstituted, they should be refrigerated at 2-8°C and used within the recommended timeframe, typically 30 days.",
  },
  {
    question: "Do you offer shipping?",
    answer:
      "Yes, we offer fast and secure shipping. Domestic orders are shipped via USPS Priority Mail, while international orders use FedEx Express. All orders include tracking information.",
  },
  {
    question: "Do you provide discounts for bulk orders?",
    answer:
      "Yes, we offer volume discounts for bulk purchases. Please contact our sales team for custom pricing on orders of 10 or more units of the same product.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Due to the nature of our products, we can only accept returns for unopened, unused products within 30 days of purchase. Products must be in their original packaging and stored properly. Please contact us before initiating a return.",
  },
]

export function FAQSection() {
  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index}`}>
          <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
