import Link from 'next/link';

export function RealismGuideLinks() {
  return <section className="panel" aria-labelledby="realism-examples-title">
    <h2 id="realism-examples-title">Compare realistic face swap examples before retrying</h2>
    <p>Match the problem in your photo to a source, target and result you can inspect.</p>
    <ul>
      <li><Link href="/realistic-face-swap#sunglasses">Sunglasses hiding the eyes: compare frames and cheek edges</Link></li>
      <li><Link href="/realistic-face-swap#cafe-hand">A hand beside the face: check the jaw and fingers</Link></li>
      <li><Link href="/realistic-face-swap#evening-light">Mismatched face swap lighting: compare the face and neck</Link></li>
      <li><Link href="/realistic-face-swap#blurry-face">A blurry face swap: decide which input to change</Link></li>
    </ul>
    <p>Use the <Link href="/realistic-face-swap#photo-checklist">realistic face swap photo checklist</Link>, then <Link href="/face-swap">try your revised photo pair in the editor</Link>.</p>
  </section>;
}
