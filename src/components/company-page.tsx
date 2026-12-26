import Link from "next/link";
import { Address } from "@/components/address";
import { Ink } from "@/components/ink";

export const COMPANY = {
  name: "Cnvrted Private Limited",
  email: "work@cnvrted.com",
  address: [
    "#41, VJ Infinity, 2nd Cross, Doctors Layout",
    "B. Channasandra, Bengaluru, Karnataka 560043, India",
  ],
};

type Photo = React.ComponentProps<"img"> & { alt: string };

export const CARD: Photo = {
  src: "/cnvrted-card.webp",
  srcSet: "/cnvrted-card-384.webp 384w, /cnvrted-card.webp 768w",
  sizes: "(max-width: 700px) 20vh, 34vw",
  alt: "Two hands holding up a printed Cnvrted Pvt. Ltd. card on a street at night",
  width: 768,
  height: 1024,
};

export const LAKE: Photo = {
  src: "/lake.webp",
  srcSet: "/lake-640.webp 640w, /lake.webp 1024w",
  sizes: "(max-width: 700px) 60vw, 34vw",
  alt: "Two people sitting side by side at the end of a stone jetty, facing a lake covered in green leaves and purple flowers",
  width: 1024,
  height: 768,
};

/** The paper every page is written on, with the footer at the bottom. */
export function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="sheet">
      {children}
      <footer>
        <Address name={COMPANY.name} lines={COMPANY.address} />
        <nav>
          <Link href="/contact">Contact</Link>
          <Link href="/scrapbook">Scrapbook</Link>
        </nav>
      </footer>
    </div>
  );
}

/** A handwritten note beside a photo. */
export function CompanyPage({
  children,
  photo = CARD,
  collage,
}: {
  children: React.ReactNode;
  photo?: Photo;
  /** Several photos in place of the one. */
  collage?: React.ReactNode;
}) {
  return (
    <Sheet>
      <main>
        <div className="letter">{children}</div>
        <figure>
          {collage ?? (
            // eslint-disable-next-line @next/next/no-img-element
            <img fetchPriority="high" {...photo} alt={photo.alt} />
          )}
          <figcaption>
            <Ink seed={7}>Building tech around the frontier</Ink>
          </figcaption>
        </figure>
      </main>
    </Sheet>
  );
}
