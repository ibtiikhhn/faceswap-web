import { GuideLinks } from '@/components/discovery';
import { RealismGuideLinks } from '@/components/realism-guide-links';
import { articleExampleImages } from '@/components/article-example-images';
import { PhotoSwapGuideFigures } from '@/components/photo-swap-guide-figures';
import { photoSwapGuideSlug } from '@/lib/photo-swap-guide';
import Link from 'next/link';
import { absoluteUrl, httpUrl, pageMetadata, serializeJsonLd } from '@/lib/seo';
import { notFound, redirect, permanentRedirect } from 'next/navigation';
import { RichText } from '@payloadcms/richtext-lexical/react';
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import { getPublishedPost, getBlogRedirect } from '@/server/cms';
import { ArrowLeft } from '@/components/icons';
export const dynamic='force-dynamic';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){
 const {slug}=await params; const {post}=await getPublishedPost(slug);
 if(!post)return {title:'Article not found',robots:{index:false,follow:false}};
 const title=post.seoTitle?.trim()||post.title; const description=post.seoDescription?.trim()||post.summary;
 const metadata=pageMetadata(title,description,`/blog/${encodeURIComponent(post.slug)}`);
 const canonical=httpUrl(post.canonicalUrl)??absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`);
 const image=httpUrl(post.socialImage)??httpUrl(post.cover.url);
 return {...metadata,alternates:{canonical},openGraph:{...metadata.openGraph,type:'article',url:canonical,
   publishedTime:post.publishedAt??undefined,modifiedTime:post.updatedAt??undefined,...(image?{images:[{url:image}]}:{})},
   twitter:{...metadata.twitter,card:image?'summary_large_image' as const:'summary' as const,...(image?{images:[image]}:{})}};
}
export default async function Article({params}:Props){const {slug}=await params;const {post}=await getPublishedPost(slug);if(!post){const rule=await getBlogRedirect(slug);if(rule){if(rule.permanent)permanentRedirect(rule.to);redirect(rule.to);}notFound();}return <article className="article"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd({'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,description:post.summary,mainEntityOfPage:httpUrl(post.canonicalUrl)??absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`),datePublished:post.publishedAt??undefined,dateModified:post.updatedAt??undefined,author:post.authorName?{'@type':'Person',name:post.authorName}:undefined,image:httpUrl(post.socialImage)??httpUrl(post.cover.url),publisher:{'@type':'Person',name:'Ibtihaj Uddin',url:absoluteUrl('/')}})}}/><Link href="/blog" className="text-link"><ArrowLeft size={14}/>Back to the journal</Link><h1>{post.title}</h1>{post.authorName&&<p className="article-byline">By {post.authorName}</p>}{post.publishedAt&&<time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en',{month:'long',day:'numeric',year:'numeric'})}</time>}<p className="article-lead" style={{marginTop:22}}>{post.summary}</p>{post.cover.url&&post.slug!==photoSwapGuideSlug&&<img className="article-cover" src={post.cover.url} alt={post.cover.alt??post.title}/>}{post.slug===photoSwapGuideSlug&&<PhotoSwapGuideFigures/>}<div className="article-body">{post.content?<RichText converters={articleExampleImages} data={post.content as SerializedEditorState}/>:null}</div>{post.slug===photoSwapGuideSlug&&<section className="panel"><h2>Choose your next photo edit</h2><p>Use the <Link href="/face-changer">face changer</Link> to replace a face in an existing picture, or make a <Link href="/custom-face-swap">custom face swap</Link> with your own portrait and target scene.</p><p>For a broader editing checklist, use the <Link href="/face-edit">face editor guide</Link>. If you want to combine appearances, compare <Link href="/face-morph">face morphing and face swapping</Link> before choosing a workflow.</p></section>}{['why-does-face-swap-look-fake', 'how-to-make-face-swap-look-realistic'].includes(post.slug)&&<RealismGuideLinks/>}<GuideLinks slug={slug}/><aside className="panel"><h2>Try the photo face swap studio</h2><p>Choose a clear photo of your face and the picture you want to recreate. Try one successful guest photo swap, compare the result, and download the image you want to keep.</p><Link href="/face-swap" className="text-link">Open the face swap photo editor</Link></aside></article>;}
