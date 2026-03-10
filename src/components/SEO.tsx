import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
}

const SEO = ({
  title = "CollegeCart - Online Delivery Near Me | Food & Grocery Delivery to Hostel",
  description = "CollegeCart delivers food, snacks, groceries & essentials to your hostel room in minutes. Online delivery near me at Quantum University, Roorkee. Order now for instant delivery!",
  keywords = "online delivery near me, food delivery near me, grocery delivery near me, hostel delivery, college delivery, quantum university delivery, roorkee delivery, instant delivery, food delivery quantum university, collegecarts, college carts, collegecart, collegecarts.in, collegecarts.com",
  canonical = "https://collegecarts.in/",
  ogImage = "https://collegecarts.in/logo.png",
  ogType = "website"
}: SEOProps) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="CollegeCart" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};

export default SEO;
