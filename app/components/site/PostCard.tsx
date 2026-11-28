import Image from 'next/image'
import Link from 'next/link'

import type { IPost } from '@/app/lib/markdown'

import { Avatar } from '../Avatar'
import { DateFormatter } from '../DateFormatter'

interface IPostCardProps {
  post: IPost
}

export function PostCard({ post }: IPostCardProps) {
  const featured = Boolean(post.featured)
  return (
    <Link href={`/blog/${post.slug}`} className={featured ? 'bs-post bs-post--featured' : 'bs-post'}>
      <div className="bs-post-img">
        <Image
          src={post.ogImage?.url || ''}
          alt={post.ogImage?.alt || ''}
          fill
          sizes="(min-width:1100px) 560px, 100vw"
        />
      </div>
      <div className="bs-post-body">
        {featured ? <span className="bs-post-flag">Featured</span> : null}
        <div className="bs-post-meta">
          <DateFormatter dateString={post.date} />
          {post.readingTime ? <span>{post.readingTime}</span> : null}
        </div>
        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>
        <Avatar name={post.author?.name || ''} picture={post.author?.picture || ''} />
        <span className="bs-card-more" aria-hidden="true">Read post <span>→</span></span>
      </div>
    </Link>
  )
}
