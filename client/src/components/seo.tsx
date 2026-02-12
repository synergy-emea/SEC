import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}

export default function SEO({ title, description, ogTitle, ogDescription }: SEOProps) {
  const fullTitle = `${title} | Singh's Eye Centre`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={ogTitle || fullTitle} />
      <meta property="og:description" content={ogDescription || description} />
    </Helmet>
  );
}
