import { useDirectus } from '@/lib/directus/directus';
import { NextResponse } from 'next/server';
export async function GET(request: Request) {
 const { searchParams } = new URL(request.url);
 const search = searchParams.get('search');
 if (!search || search.length < 3) {
  return NextResponse.json({ error: 'Query must be at least 3 characters.' }, { status: 400 });
 }
 const { directus, readItems } = useDirectus();
 try {

  const [pages, posts, products] = await Promise.all([
   // ------------------ PAGES ------------------
   directus.request(
    readItems('pages', {
     filter: {
      _or: [{ title: { _contains: search } }, { permalink: { _contains: search } }],
     },
     fields: ['id', 'title', 'permalink', 'seo'],
     limit: 10,
    }),
   ),
   // ------------------ POSTS ------------------
   directus.request(
    readItems('posts', {
     filter: {
      _and: [
       { status: { _eq: 'published' } },
       {
        _or: [
         { title: { _contains: search } },
         { description: { _contains: search } },
         { slug: { _contains: search } },
         { content: { _contains: search } },
        ],
       },
      ],
     },
     fields: ['id', 'title', 'description', 'slug', 'status'],
     limit: 10,
    }),
   ),
   // ------------------ PRODUCTS ------------------
   directus.request(
    readItems('products', {
     filter: {
      _or: [
       { title: { _contains: search } },
       { description: { _contains: search } },
       { slug: { _contains: search } },
      ],
     },
     fields: ['id', 'title', 'description', 'slug'],
     limit: 10,
    }),
   ),
  ]);

  const results = [

   ...pages.map((page: any) => ({
    id: page.id,
    title: page.title,
    description: page?.seo?.meta_description || '',
    type: 'Page',
    link: `/${page.permalink.replace(/^\/+/, '')}`,
   })),

   ...posts.map((post: any) => ({
    id: post.id,
    title: post.title,
    description: post.description,
    type: 'Post',
    link: `/blog/${post.slug}`,
   })),

   ...products.map((product: any) => ({
    id: product.id,
    title: product.title,
    description: product.description || '',
    type: 'Product',
    link: `/products/${product.slug}`,
   })),
  ];
  return NextResponse.json(results);
 } catch (error) {
  console.error('Error fetching search results:', error);
  return NextResponse.json({ error: 'Failed to fetch search results.' }, { status: 500 });
 }
}