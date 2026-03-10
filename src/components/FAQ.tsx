import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is CollegeCart?",
      answer: "CollegeCart (also known as College Cart, College Carts, or CollegeCarts) is a hostel-based instant delivery service that brings food, groceries, snacks, and everyday essentials directly to your hostel room at Quantum University, Roorkee. We make student life easier by providing fast and reliable delivery services."
    },
    {
      question: "How does CollegeCart delivery work?",
      answer: "Simply visit our website or app, browse through our wide selection of products, add items to your cart, place your order, and track your delivery in real-time. Your order will be delivered directly to your hostel room within minutes."
    },
    {
      question: "What areas does CollegeCart serve?",
      answer: "CollegeCart currently serves Quantum University hostels in Roorkee, Uttarakhand. We are expanding to more colleges and universities across India soon."
    },
    {
      question: "What can I order from CollegeCart?",
      answer: "You can order a wide variety of items including hot food from restaurants, fresh groceries, snacks, beverages, stationery, toiletries, and other daily essentials. Everything a college student needs!"
    },
    {
      question: "What are the delivery charges?",
      answer: "Delivery charges vary based on your order value and location. We often have free delivery promotions for orders above a certain amount. Check our app for current offers."
    },
    {
      question: "What payment methods does CollegeCart accept?",
      answer: "We accept multiple payment methods including Cash on Delivery, Credit/Debit Cards, UPI, PhonePe, Google Pay, Paytm, and other digital wallets through our secure Razorpay payment gateway."
    },
    {
      question: "How long does delivery take?",
      answer: "Most deliveries are completed within 20-30 minutes. Delivery time may vary based on order volume, distance, and product availability. You can track your order in real-time."
    },
    {
      question: "Can I cancel or modify my order?",
      answer: "Yes, you can cancel or modify your order within a few minutes of placing it. Once the order is being prepared or out for delivery, cancellation may not be possible. Please check our Terms & Conditions for detailed information."
    },
    {
      question: "How do I become a CollegeCart partner?",
      answer: "If you're a restaurant owner, grocery store, or vendor interested in partnering with CollegeCart, visit our Partner page and fill out the application form. Our team will contact you with further details."
    },
    {
      question: "Is CollegeCart available 24/7?",
      answer: "CollegeCart operates from 8:00 AM to 11:00 PM daily. Operating hours may vary based on partner availability and college regulations."
    },
    {
      question: "How do I contact CollegeCart support?",
      answer: "You can reach our customer support team via email at support@collegecarts.in or call us at +91-7248316506. You can also visit our Contact page for more information."
    },
    {
      question: "Does CollegeCart offer discounts for students?",
      answer: "Yes! We regularly offer student-friendly discounts, promotional codes, and special offers. Follow us on social media and check our app for the latest deals."
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about CollegeCart delivery service
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-accent transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
