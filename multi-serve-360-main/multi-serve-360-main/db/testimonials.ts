interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: "Rajesh Kumar",
    role: "Business Owner",
    company: "Tech Startup",
    content:
      "Multi Serve 360 has been a game-changer for our business. They handle all our compliance needs and save us countless hours every month.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Founder",
    company: "E-commerce Store",
    content:
      "Finally, a one-stop solution for all GST and business services. Their team is knowledgeable and responsive.",
    rating: 5,
  },
  {
    name: "Amit Patel",
    role: "CFO",
    company: "Manufacturing Company",
    content: "The software solutions and compliance support have significantly improved our operational efficiency.",
    rating: 4,
  },
  {
    name: "Neha Singh",
    role: "Director",
    company: "Consulting Firm",
    content: "Excellent service quality and professional support. Highly recommended for any business.",
    rating: 5,
  },
  {
    name: "Vikram Desai",
    role: "CEO",
    company: "Import-Export Firm",
    content: "Outstanding team and exceptional service quality. They understand business needs perfectly.",
    rating: 5,
  },
]

export default testimonials