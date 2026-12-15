export const realisticTitle = 'Realistic Face Swap Online: Photo Examples & Tips';
export const realisticDescription = 'Try a realistic face swap online. Compare source, target and result photos, check lighting and facial detail, and fix common problems. One guest swap free.';

// Supplied example sets, not a controlled benchmark or newly generated retries.
export const realisticExamples = [
  {
    id: 'sunglasses', title: 'Realistic face swap with sunglasses: inspect the hidden edges',
    width: 900, height: 1600,
    sourceAlt: 'Source portrait with uncovered eyes for the sunglasses face swap example',
    targetAlt: 'Original Eiffel Tower selfie with sunglasses and a raised hand',
    resultAlt: 'Realistic face swap example in the Eiffel Tower selfie, with sunglasses covering the eyes',
    observation: 'The target has dark lenses across both eyes and a raised hand above the head. The supplied result still has the glasses; their coverage makes eye detail harder to judge than in an uncovered portrait.',
    inspect: 'Compare the nose bridge, lens rims and cheek below each lens. Check the mouth against the source, then compare the hand, hair and tower with the target.',
    retry: 'If the glasses or face boundary look wrong in your result, try a target with uncovered eyes. Keep the source fixed so you can see what changing the target does.',
    issue: 'covered-features',
  },
  {
    id: 'cafe-hand', title: 'A hand beside the cheek: check the face boundary',
    width: 900, height: 1125,
    sourceAlt: 'Clear source portrait used for the seated café face swap',
    targetAlt: 'Original café portrait with a hand resting beside the cheek and a grey sweater',
    resultAlt: 'Café photo face swap result showing the cheek next to the hand and sweater sleeve',
    observation: 'In this pair, the target’s hand touches the side of the face. The result gives you a close view of where the cheek, fingers and hair meet.',
    inspect: 'Follow the jaw toward the fingers. Compare the hand and sleeve with the target, then check the eyes and mouth against the source at full size.',
    retry: 'If the cheek blends into the hand, choose a target with more space around the face. A similar expression in the source is another input to test separately.',
    issue: 'covered-features',
  },
  {
    id: 'evening-light', title: 'Face swap lighting and skin tone in an evening portrait',
    width: 896, height: 1200,
    sourceAlt: 'Daylit source portrait for the evening-light realistic AI face swap comparison',
    targetAlt: 'Original restaurant portrait with a tilted head, dark windows and warm indoor lighting',
    resultAlt: 'Evening face swap result showing the face, neck and hair under restaurant lighting',
    observation: 'The source and target were photographed in visibly different settings. The restaurant target has a tilted head, warm interior light and a dark background.',
    inspect: 'Compare the brightness of the forehead, cheeks and neck. Inspect the jawline and hair against the target; a sharp face alone does not establish a natural match.',
    retry: 'If the face looks brighter than the neck, try a source with closer lighting and fewer filters. The editor has no manual lighting or skin-tone controls.',
    issue: 'lighting-match',
  },
] as const;

export const realisticFaqs = [
  { question: 'How do I make a realistic face swap online?', answer: 'Choose a sharp source portrait and a target with a similar head angle, expression and lighting. Upload both to the photo face swap editor, generate, then compare the output with both originals. Inspect the eyes, mouth, hairline and neck before downloading.' },
  { question: 'Can I try a realistic face swap online free, without signing up?', answer: 'Yes. You can try one successful guest photo swap without creating an account. Free use is not unlimited; continued use requires signing in and using credits. A failed processing job releases the reserved trial or credit.' },
  { question: 'What should I compare to find the most realistic face swap tool?', answer: 'Use the same source and target photos in each tool. Compare likeness, head angle, eyes, mouth, skin transitions and changes outside the face at the same display size. Include unsuccessful results and trial limits. SwapThisFace has not established a most-realistic ranking through a controlled comparison.' },
  { question: 'How do I get a high quality face swap from my photos?', answer: 'Start with sharp, unobstructed faces rather than relying on image dimensions. Match head angles, expressions and light as closely as practical. Review the result at normal size and enlarged. If you retry, change one input and compare the same area in both outputs.' },
  { question: 'Why does my face swap look blurry or fake?', answer: 'Check whether the original face is tiny, blurry, strongly turned or covered. If the face looks pasted on, compare lighting and the face-to-neck boundary. Try a clearer source or a more compatible target, one change at a time. Another attempt does not guarantee a better result.' },
  { question: 'Can a realistic AI face swap work with glasses or a hand near the face?', answer: 'It can produce a result, but covered features and nearby objects need careful review. Inspect glasses rims, fingers, the cheek and the hairline against the original target. If those boundaries look distorted, try a target with an unobstructed face.' },
  { question: 'Can I make a realistic face swap in a group photo?', answer: 'Automatic multiple-face swapping is supported for still photos. The tool chooses the face or faces that fit best, so some may stay unchanged. Review each changed face. Assigning a separate source portrait to each person is not supported.' },
  { question: 'Is a photorealistic face swap the same as a high-resolution image?', answer: 'No. A sharp image can still have an expression, shadow or skin transition that does not fit the scene. For a photorealistic face swap, compare resemblance to the source and consistency with the target, as well as resolution.' },
  { question: 'What do hyper realistic face swap and ultra realistic face swap mean?', answer: 'These labels describe an intended appearance, not a standardized quality score. Inspect full-size examples and test your own photo pair rather than relying on the label. A useful comparison shows the source, target and result together.' },
  { question: 'Which files can I use for a realistic face swap photo?', answer: 'Use JPG, PNG or WebP photos up to 10 MB each. Convert HEIC files to a supported format first. Keep the original detail where possible; enlarging a blurry image does not recover missing facial information. This editor does not support video, animated GIFs or live camera swaps.' },
] as const;
