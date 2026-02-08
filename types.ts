
export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
}

export interface PortfolioItemProps {
  id: string;
  title: string;
  client: string;
  image: string;
}

export interface CategoryItemProps {
  label: string;
  image: string;
}

export interface FAQItemProps {
  question: string;
  answer: string;
}

export interface TestimonialProps {
  name: string;
  text: string;
  rating: number;
}
