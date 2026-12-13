import IndustryShowcase from "@/components/public/IndustryShowcase.jsx";
import WebsiteControl from "@/components/public/WebsiteControl.jsx";
import TrustPoints from "@/components/public/TrustPoints.jsx";
import Container from "@/components/layout/Container.jsx";
import "@/styles/home-showcase.css";

// Homepage, after Education technology: the industry showcase, "Your website.
// Your business. Your control." and the trust points. Home.jsx loads this
// chunk lazily, so its JavaScript, captures and stylesheet (home-showcase.css,
// device-mockup.css, trust-points.css) never block the first render.
export default function HomeShowcaseSections() {
  return (
    <>
      <IndustryShowcase />
      <WebsiteControl />
      <Container>
        <TrustPoints placement="home" className="home-trust-points" />
      </Container>
    </>
  );
}
