import Image from 'next/image';

interface ICoverImageProps {
  title: string;
  src: string;
  alt: string;
  priority?: boolean;
}

export const CoverImage = ({ src, alt, priority = false }: ICoverImageProps) => {
  return (
    <figure className="bs-cover">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width:1100px) 960px, 100vw"
      />
    </figure>
  );
};
