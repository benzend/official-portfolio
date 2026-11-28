import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { useState, useCallback, useEffect } from 'react';

import { Cli, CliCommand } from '../../app/components/Cli';
import { Modal } from '../../app/components/Modal';
import { PostBody } from '../../app/components/PostBody';
import { PostHeader } from '../../app/components/PostHeader';
import { PostToc, type ITocItem } from '../../app/components/site/PostToc';
import { SiteShell } from '../../app/components/site/SiteShell';
import { getPostBySlug, getAllPostSlugs, IPost } from '../../app/lib/markdown';
import { renderPostHtml } from '../../app/lib/post-html';

interface IPostPageProps {
  post: IPost;
  contentHtml: string;
  toc: ITocItem[];
}

export default function PostPage({ post, contentHtml, toc }: IPostPageProps) {
  const router = useRouter();
  const [showCliModal, setShowCliModal] = useState(false);

  const cliCommands: CliCommand[] = [
    {
      text: 'ls',
      description: 'Lists the pages you can navigate to using `cd`',
      value: null,
      subcommands: [],
      flags: [],
      callback: (self, outputCallback) => {
        outputCallback("home\nblog");
      }
    },
    {
      text: 'cd',
      description: 'Navigates you to the page you want to go to. Use `cd` to see where you can go',
      value: null,
      subcommands: [],
      flags: [],
      callback: (self) => {
        if (self.value === 'home') {
          router.push('/');
          setShowCliModal(false);
        } else if (self.value === 'blog') {
          router.push('/blog');
          setShowCliModal(false);
        }
      }
    },
  ];

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (event.key === ' ' && event.shiftKey) {
      setShowCliModal(prev => !prev);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  if (router.isFallback || !post) {
    return null;
  }

  return (
    <>
      <Head>
        <title>{`${post.title} | Benjamin Scott`}</title>
        <meta name="description" content={post.excerpt || ''} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt || ''} />
        {post.ogImage?.url ? <meta property="og:image" content={post.ogImage.url} /> : null}
      </Head>
      <SiteShell bg="still" current="blog">
        <Link href="/blog" className="bs-back">
          <span aria-hidden="true">←</span> Back to blog
        </Link>
        <article>
          <PostHeader
            title={post.title}
            coverImage={post.ogImage}
            date={post.date}
            author={post.author}
            readingTime={post.readingTime}
          />
          <div className="bs-read-grid">
            <div className="bs-prose-panel">
              <PostBody html={contentHtml} />
            </div>
            <PostToc items={toc} />
          </div>
        </article>
        <div className="bs-post-foot">
          <Link href="/blog" className="bs-back" style={{ margin: 0 }}>
            <span aria-hidden="true">←</span> Back to blog
          </Link>
        </div>
      </SiteShell>
      <Modal show={showCliModal}>
        <Cli commands={cliCommands} handleExit={() => setShowCliModal(false)} />
      </Modal>
    </>
  );
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug, ['content']);
  if (!post) {
    return { notFound: true };
  }

  const { html, toc } = await renderPostHtml(post.content || '');

  return {
    props: {
      post,
      contentHtml: html,
      toc,
    },
  };
}

export async function getStaticPaths() {
  const slugs = getAllPostSlugs();
  const paths = slugs.map((slug) => ({
    params: { slug },
  }));

  return {
    paths,
    fallback: false,
  };
}
