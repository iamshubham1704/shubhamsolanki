import Image from "next/image";

const photos = [
  { src: "/milestones/stellar-bootcamp.png", width: 231, height: 325, alt: "Two presenters at the Build with Stellar Bootcamp", title: "Build with Stellar Bootcamp" },
  { src: "/milestones/1.jpg", width: 1024, height: 768, alt: "Receiving a certificate in a computer lab", title: "Certificate handover" },
  { src: "/milestones/5.png", width: 1024, height: 576, alt: "Organising team in front of an Azure Developer Community slide", title: "Azure Developer Community" },
];

export default function Field() {
  return (
    <section id="moments" className="wrap section">
      <div className="section-heading"><h2>Community</h2></div>
      <div className="photo-grid">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 600px) 90vw, (max-width: 1378px) 30vw, 414px"
            />
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
