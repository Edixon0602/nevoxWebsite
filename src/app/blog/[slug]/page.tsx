import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getBlogPost, getBlogPosts } from '@/lib/blog'
import { BlogLayout } from '@/components/layout/BlogLayout'
import { absoluteUrl } from '@/lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params
  const post = getBlogPost(resolvedParams.slug)
  if (!post) return {}

  const pageTitle = post.meta.title.length <= 54 ? `${post.meta.title} | Nevox` : post.meta.title

  return {
    title: pageTitle,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      url: absoluteUrl(`/blog/${resolvedParams.slug}`),
      type: 'article',
      publishedTime: post.meta.date,
      modifiedTime: post.meta.lastUpdated,
      authors: ['Edixon Serrano'],
      images: post.meta.image ? [post.meta.image] : undefined,
    },
    alternates: {
      canonical: `/blog/${resolvedParams.slug}`,
    }
  }
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params
  const post = getBlogPost(resolvedParams.slug)
  if (!post) notFound()

  // Schema generation
  const postUrl = absoluteUrl(`/blog/${resolvedParams.slug}`)
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.meta.title,
    "description": post.meta.description,
    "image": post.meta.image ? absoluteUrl(post.meta.image) : undefined,
    "datePublished": post.meta.date,
    "dateModified": post.meta.lastUpdated || post.meta.date,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl
    },
    "author": {
      "@type": "Person",
      "name": "Edixon Serrano",
      "url": absoluteUrl('/blog/autor/edixon-serrano')
    },
    "publisher": {
      "@type": "Organization",
      "name": "Nevox",
      "logo": {
        "@type": "ImageObject",
        "url": absoluteUrl('/icon.png')
      }
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": absoluteUrl("/")
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": absoluteUrl("/blog")
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.meta.title,
        "item": postUrl
      }
    ]
  }

  const currentTags = new Set(post.meta.tags ?? [])
  const relatedPosts = getBlogPosts()
    .filter((p) => p.slug !== resolvedParams.slug)
    .map((p) => ({
      post: p,
      overlap: (p.tags ?? []).filter((tag) => currentTags.has(tag)).length,
    }))
    .sort((a, b) => {
      if (b.overlap !== a.overlap) return b.overlap - a.overlap
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime()
    })
    .slice(0, 3)
    .map(({ post: p }) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      tags: p.tags ?? [],
    }))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogLayout frontMatter={post.meta} relatedPosts={relatedPosts}>
        <MDXRemote 
          source={post.content} 
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
            }
          }}
        />
      </BlogLayout>
    </>
  )
}
