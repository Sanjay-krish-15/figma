import BlogHero from "../Blog page/BlogHero";
import BlogContent from "../Blog page/BlogContent";
import Footer from "../Footer/Footer";

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogContent />
      <Footer height={400}/>
    </>
  );
}