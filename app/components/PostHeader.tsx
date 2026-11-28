import Image from 'next/image';

import { CoverImage } from './CoverImage';
import { DateFormatter } from './DateFormatter';

interface IPostHeaderProps {
  title: string;
  coverImage?: { url: string; alt?: string };
  date: string;
  author?: { name: string; picture: string };
  readingTime?: string;
}

export const PostHeader = ({ title, coverImage, date, author, readingTime }: IPostHeaderProps) => {
  return (
    <>
      <header className="bs-post-head">
        <h1 className="bs-post-title">{title}</h1>
        <div className="bs-byline">
          <span className="bs-by-name">
            {author?.picture ? (
              <Image src={author.picture} alt="" width={32} height={32} />
            ) : null}
            {author?.name}
          </span>
          <span>
            <DateFormatter dateString={date} />
          </span>
          {readingTime ? <span>{readingTime}</span> : null}
        </div>
      </header>
      {coverImage?.url ? (
        <CoverImage title={title} src={coverImage.url} alt={coverImage.alt || ''} priority />
      ) : null}
    </>
  );
};
