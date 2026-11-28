import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState, useCallback, useEffect } from 'react';

import { Cli, CliCommand } from '../app/components/Cli';
import { Modal } from '../app/components/Modal';
import { PostCard } from '../app/components/site/PostCard';
import { SiteShell } from '../app/components/site/SiteShell';
import { getAllPosts, IPost } from '../app/lib/markdown';
import { metadata as siteMetadata } from '../app/metadata';

interface IBlogProps {
  posts: IPost[];
}

const description = typeof siteMetadata.description === 'string'
  ? siteMetadata.description
  : "Benjamin Scott's blog posts";

export default function Blog({ posts }: IBlogProps) {
  const [showCliModal, setShowCliModal] = useState(false);
  const [keysPressed, setKeysPressed] = useState<string[]>([]);
  const [, setKeyPressTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    setKeyPressTimeout(
      setTimeout(() => {
        setKeysPressed([]);
      }, 500)
    );

    if (keysPressed[0] === ' ' && event.key === 't') {
      setTimeout(() => {
        setShowCliModal(prev => !prev);
      }, 10);
      return setKeysPressed([]);
    }

    setKeysPressed(keysPressed => [...keysPressed, event.key]);
  }, [keysPressed]);

  const router = useRouter();

  const cliCommands: CliCommand[] = [
    {
      text: 'ls',
      description: 'Lists the pages you can navigate to using `cd`',
      value: null,
      subcommands: [],
      flags: [],
      callback: (self, outputCallback) => {
        outputCallback("home");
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
        }
      }
    },
  ];

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  return (
    <>
      <Head>
        <title>Blog Posts | Benjamin Scott</title>
        <meta name="description" content={description} />
      </Head>
      <SiteShell bg="calm" current="blog" currentIsPage>
        <header className="bs-pagehead">
          <p className="bs-eyebrow">Benjamin Scott&apos;s</p>
          <h1 className="bs-title">Blog Posts</h1>
        </header>
        <div className="bs-posts">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </SiteShell>
      <Modal show={showCliModal}>
        <Cli commands={cliCommands} handleExit={() => setShowCliModal(false)} />
      </Modal>
    </>
  );
}

export function getStaticProps() {
  const posts = getAllPosts([
    'title',
    'featured',
    'excerpt',
    'ogImage',
    'author',
    'slug',
    'date',
    'readingTime',
  ]);
  return {
    props: {
      posts,
    },
  };
}
