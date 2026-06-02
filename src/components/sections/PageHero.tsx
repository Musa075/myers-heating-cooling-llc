import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle: string;
  bgImage: string;
}

export default function PageHero({ title, subtitle, bgImage }: PageHeroProps) {
  return (
    <section className="bg-primary text-white py-40 px-4 text-center relative overflow-hidden min-h-[400px] flex items-center justify-center">
      {/* Background Image and Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt={title}
          fill
          priority
          className="object-cover opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-primary/70 to-primary-light/50" />
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none z-0" />
      
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4 relative z-10">
        <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-base md:text-lg text-bg-light/85 max-w-2xl font-medium leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
