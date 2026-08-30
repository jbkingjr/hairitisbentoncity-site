import { BrandMarquee } from "@/components/brand-marquee";
import { IdentityBlock } from "@/components/identity-block";
import { ImageShowcase } from "@/components/image-showcase";

export default function Home() {
  return (
    <>
      <ImageShowcase />
      <IdentityBlock />
      <BrandMarquee />
    </>
  );
}
