import { TemplateGallery, GuideLinks } from '@/components/discovery';
import { FaceSwapShowcase } from '@/components/face-swap-showcase';
import Link from 'next/link';
import Image from 'next/image';
import './home.css';
import { pageMetadata, absoluteUrl, serializeJsonLd } from '@/lib/seo';
import { PhotoPossibilities, PhotoIdeas, PhotoEditingExplainer, HomeQualityGuide, HomeFaq } from '@/components/home-content';
import { StudioInvitation } from '@/components/site-shell';
import { ArrowUpRight, ArrowRight, Sparkles, ShieldCheck, Layers, ImagePlus, Zap } from '@/components/icons';
import { SwapStudio } from '@/components/swap-studio';

export const metadata = pageMetadata('AI Face Swap Online — Put Your Face in Any Photo', 'Swap a face between two photos with our online AI face swap tool. Put your face on another picture to create realistic portraits, travel edits and memes.', '/');

export default function Home() {
 return <div className="home-redesign"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd({'@context':'https://schema.org','@type':'WebSite','@id':absoluteUrl('/#website'),name:'SwapThisFace',alternateName:'SwapThisFace.com',url:absoluteUrl('/'),inLanguage:'en',publisher:{'@type':'Person',name:'Ibtihaj Uddin'}})}}/>
 <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> AI PHOTO FACE SWAP · MADE FOR YOUR IMAGINATION</div><h1>Your face.<br />Any scene.<br /><span className="serif-word">A whole new photo.</span></h1><p className="hero-description">Recreate a photo with your face. Turn two pictures into a realistic portrait, a travel-inspired edit, or your next great meme with our online AI face swap tool.</p><StudioInvitation /><p className="hero-trial-note">One successful photo swap free. No signup needed to try.</p><div className="hero-benefits"><span><ShieldCheck size={16} /> Uploads aren’t public</span><span><Zap size={16} /> No app to install</span></div></div>
 <FaceSwapShowcase /></section><nav className="home-jump-nav wrap" aria-label="Explore this page"><span>MAKE IT YOURS</span><a href="#studio">Try face swap ↗</a><a href="#choose-scene">Templates ↗</a><a href="#how-it-works">How it works</a><a href="#photo-ideas-title">What you can create</a><a href="#home-faq-title">FAQs</a></nav>
 <section className="studio-section" id="studio"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">UPLOAD YOUR PHOTOS</div><h2>Try the AI face swap tool<span className="lime-text">.</span></h2></div><p>Your portrait supplies the face. Your target supplies the scene.</p></div><SwapStudio /><TemplateGallery/><GuideLinks/></div></section>
 <section className="how-section wrap" id="how-it-works"><div className="section-heading"><div><div className="eyebrow">FROM UPLOAD TO DOWNLOAD</div><h2>How to use AI face swap online.</h2></div><Link className="text-link" href="/blog/how-to-swap-a-face-between-two-photos">How to replace a face in an existing photo <ArrowUpRight size={17} /></Link></div><div className="steps-grid"><Step number="01" image="source" alt="Clear source portrait supplying the face for the swap" icon={<ImagePlus />} title="Start with your face" text="Choose a clear, front-facing photo. Good light makes a good starting point." /><Step number="02" image="paris-target" alt="Original target portrait beside the Eiffel Tower" icon={<Layers />} title="Choose the target photo" text="Upload the picture you want to appear in. Use a photo with clear, unobstructed faces." /><Step number="03" image="paris-result" alt="Completed photo face swap in the Paris scene" icon={<Sparkles />} title="Compare and download" text="Generate your swap, inspect the face and surrounding details, then save the finished photo." /></div></section>
 <PhotoIdeas /><PhotoPossibilities /><HomeQualityGuide /><PhotoEditingExplainer /><HomeFaq /><section className="bottom-cta wrap"><div><div className="eyebrow">READY TO TRY YOUR PHOTOS?</div><h2>Create your AI face swap.</h2><p>Choose your portrait and a target photo. Compare the result before you save it.</p></div><Link href="/face-swap" className="button button-dark">Open the face swap tool <ArrowRight size={18} /></Link></section>
 </div>;
}
function Step({number,icon,title,text,image,alt}:{number:string;icon:React.ReactNode;title:string;text:string;image:string;alt:string}) {
 return <article className="step-card"><div className="home-step-photo"><Image src={`/images/examples/${image}.webp`} width={600} height={750} sizes="(max-width: 760px) 90vw, 30vw" alt={alt}/><span>{number}</span></div><div className="step-top"><span className="step-icon">{icon}</span></div><h3>{title}</h3><p>{text}</p></article>;
}
