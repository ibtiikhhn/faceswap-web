export interface TemplateCategory {
  slug: string;
  label: string;
  title: string;
  description: string;
  heading: string;
  intro: string[];
  templateIds: string[];
  galleryTitle: string;
  galleryIntro: string;
  steps: { title: string; text: string }[];
  sections: { title: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
  related: { href: string; label: string; description: string }[];
}

export const templateCategories: TemplateCategory[] = [
  {
    slug: 'professional-headshots', label: 'Professional headshots',
    title: 'Professional Headshot Face Swap Templates | AI Photo Editor',
    description: 'Create a professional-looking portrait with headshot face swap templates. Explore office, blazer and studio photos with tips for natural lighting and crops.',
    heading: 'Professional headshot face swap templates',
    intro: [
      'Put your face into a business portrait with a setting and outfit you like. Choose a studio headshot, a relaxed office scene or a blazer portrait, then add a clear selfie in the SwapThisFace photo editor. Each template opens with the target photo selected so you can focus on finding a compatible source.',
      'A good professional photo face swap should still look recognizably like you. Start with a recent, unfiltered portrait and compare the result at full size before using it as a profile picture. The target supplies the pose, clothes, hair and background; your source supplies the face.'
    ],
    templateIds: ['studio-headshot', 'window-portrait', 'black-blazer', 'navy-suit', 'office-portrait', 'blazer-portrait'],
    galleryTitle: 'Choose a studio, office or business portrait',
    galleryIntro: 'These six original target photos offer different framing and light. For a small avatar, start with a close headshot. For a larger personal website image, a seated or three-quarter portrait gives the setting more room. Select a picture to load it in the editor.',
    steps: [
      {title:'Pick the crop you actually need',text:'Decide where the finished portrait will appear. A close studio face is easier to recognize in a circular avatar, while a wider blazer portrait can suit an author bio. Open the full target first and check whether a square crop would cut off the hair or chin.'},
      {title:'Upload a recent face photo',text:'Choose a JPG, PNG or WebP under 10 MB. Use one clearly visible face with a similar head turn and expression. Soft window light is a useful starting point; avoid a selfie with deep sunglasses, a strong beauty filter or a bright flash hotspot.'},
      {title:'Compare identity before downloading',text:'Review the processing notice, generate the photo, and compare the eyes, nose and mouth with your source. Then inspect the neck, collar and hairline against the target. Download the result you want to keep and make your final profile crop in an image editor.'}
    ],
    sections: [
      {title:'Choose a headshot template by lighting and expression',paragraphs:[
        'A suit alone does not make a portrait convincing. The window-light and bright-office templates have directional light, so a uniformly overexposed selfie can be a difficult match. The plain studio background makes facial detail easier to judge, while the darker blazer scene needs a source with enough visible detail in both eyes.',
        'Match the mouth as well as the head turn. A wide, toothy smile and a closed-mouth target can change the mood or create an awkward transition. Start with a source close to the intended expression. If the first output needs another attempt, keep the target and change the source so you can tell which difference helped.'
      ]},
      {title:'Make a profile picture that works at small sizes',paragraphs:[
        'Preview your downloaded image at the size someone will see beside a message or biography. Leave a little space above the hair and below the chin. A full outfit may look appealing in a large image but leave the face too small in a circular profile crop. The clean studio and window-light targets are useful starting points when face visibility matters most.',
        'Check the edges before sharpening or adding a filter. Inspect the ears, jaw, beard boundary if present, and the point where the face meets the shirt collar. Heavy smoothing can hide texture while weakening resemblance. A clearer source or simpler target is usually a more informative next attempt than stacking finishing filters.'
      ]},
      {title:'Use an edited business portrait thoughtfully',paragraphs:[
        'These templates are useful for exploring a personal profile style without arranging a new outfit or location. Choose a result that reflects your current appearance and the tone of the profile. A neutral studio photo, a relaxed office portrait and a dramatic fashion pose communicate different things even when the same face is used.',
        'For a profile service that requires a real photograph or has rules about AI-edited images, follow those requirements. This workflow creates a face-swapped portrait; it does not provide identity verification, a passport photo or proof that a professional photo session took place.'
      ]}
    ],
    faqs: [
      {question:'How do I put my face on a professional photo?',answer:'Choose a headshot template, upload your portrait under “Your face,” and wait for both previews. Review the processing notice and generate your swap. Compare resemblance and facial boundaries before downloading and cropping the photo for your profile.'},
      {question:'Is this an AI headshot generator or a face swap?',answer:'It is a photo face swap using an existing portrait template. The target establishes the outfit, pose and setting. You do not generate a new scene from a text prompt, and the editor does not provide separate controls for changing the suit or background.'},
      {question:'Can I use the portrait for LinkedIn or a business profile?',answer:'Choose a result that accurately represents your appearance and check the destination’s current photo rules. Preview the circular crop before uploading. If the service requires an unedited photograph, use an original photo that meets its requirements instead.'},
      {question:'Will the template change my hair or clothes?',answer:'The target photo already contains the hairstyle, clothing and body pose. The source is used for the face swap, so this is not a way to transfer your whole hairstyle or outfit. Review the complete output for any unintended changes.'},
      {question:'Which selfie gives a more natural headshot?',answer:'Use a clear, recent portrait with visible eyes, soft light and a head angle close to the template. A lightly smiling source suits a lightly smiling target better than a strongly different expression. Avoid heavy filters that remove useful facial detail.'},
      {question:'Can I try a headshot template for free?',answer:'The current guest offer includes one successful photo swap. Further generations use available subscription or purchased credits. The same upload and preview workflow applies when you choose a template; check the pricing page for current offers.'}
    ],
    related: [
      {href:'/realistic-face-swap',label:'Review a realistic face swap',description:'Compare real source, target and result examples before choosing your next selfie.'},
      {href:'/blog/how-to-swap-a-face-between-two-photos',label:'Use two photos of your own',description:'Follow the full upload-and-compare workflow with a custom portrait target.'}
    ]
  },
  {
    slug:'travel',label:'Travel photos',title:'Travel Photo Face Swap Templates — Put Yourself in the Scene',
    description:'Put your face in a travel photo with city, coast and outdoor face swap templates. Choose a scene and learn how to match light, pose and photo framing.',
    heading:'Travel photo face swap templates',
    intro:[
      'Recreate a travel-photo scene with your face. Choose a city portrait, a coastal afternoon or an outdoor escape, then bring a clear selfie to the editor. SwapThisFace loads the selected target so you can try a photo concept with the setting already in place.',
      'The most useful travel face swap template is one where both the destination and your face remain readable. A wide landscape gives the scene space; a closer portrait makes resemblance easier to inspect. Browse the options below and choose for the face angle and light as well as the location.'
    ],
    templateIds:['paris','london-travel','riverside-travel','city-travel','turquoise-coast','coast','hillside','woodland','city'],
    galleryTitle:'Explore city, seaside and outdoor photo templates',
    galleryIntro:'Choose from nine original target photos, including Eiffel Tower and Westminster backdrops, riverside portraits, coastal scenery and quieter outdoor settings. New template previews show the target before a swap. Where an existing comparison is available, you can also inspect its source and result.',
    steps:[
      {title:'Select a setting with a usable face',text:'Open the target at full size. Check the eyes, nose and mouth before selecting it. A landmark may be sharp while the face is small or turned. Choose a closer portrait if resemblance matters more than showing the entire landscape.'},
      {title:'Match your selfie to the outdoor light',text:'Upload a clear JPG, PNG or WebP up to 10 MB. Try a source with a similar head turn and a natural expression. Keep both eyes visible where the target does, and avoid a source with colored indoor lighting when the target is in neutral daylight.'},
      {title:'Review the person and the place',text:'After generating, compare the face, neck and hairline, then check the landmark and surrounding scene. Download the image and crop for the place you will share it. Keep enough of the background to communicate the travel idea.'}
    ],
    sections:[
      {title:'Put yourself in a travel photo without losing the setting',paragraphs:[
        'Choose the framing around the story you want to tell. The London portrait keeps a familiar clock tower behind a prominent face. The hillside scene gives more room to the landscape and a caption. The coastal templates balance the person against water and scenery. These differences matter more than simply choosing the most dramatic backdrop.',
        'A tight social-media crop can remove the detail that made a travel template appealing. Preview a square or vertical crop before you spend time on the final caption. Keep the Eiffel Tower, river or coastline visible if that is the point of the edit. For a small avatar, prioritize a larger face and accept that less of the destination will fit.'
      ]},
      {title:'Match sunlight, head turns and expressions',paragraphs:[
        'Outdoor photos often have stronger contrast than indoor selfies. Look at which cheek is brighter and whether the neck is shaded. In the turquoise-coast target, sunlight is part of the look. A heavily filtered or overexposed source can make it harder to judge the output. Start with clear facial detail and inspect the face-to-neck transition after generation.',
        'The woodland target adds an over-the-shoulder pose and fabric near the cheek. A front-facing source may be a less compatible match than a portrait with a similar turn. The café and city portraits offer different framing if the first scene proves difficult. Change one input at a time instead of submitting the same pair repeatedly.'
      ]},
      {title:'Travel edits for mood boards, jokes and personal ideas',paragraphs:[
        'Use a travel photo face swap to explore an imaginary weekend, make a destination mood board or personalize a lighthearted holiday joke. The café photo suits an everyday break; the hillside image can exaggerate an escape from a small task. Short captions work best when the scene already tells part of the story.',
        'Present an invented trip as an edit or idea so people understand what they are seeing. The template supplies the location and pose; it is not a record of where you have been. If you have your own holiday photo, upload it as a custom target instead and use a face photo you have permission to process.'
      ]}
    ],
    faqs:[
      {question:'How can I put my face in a travel photo?',answer:'Select a travel template to open it in the editor, then upload a separate portrait of your face. Review the previews and processing notice, generate the swap, and compare the result with the original target before downloading.'},
      {question:'Can I recreate a Paris or London photo with my face?',answer:'Yes. The gallery includes an Eiffel Tower portrait and a riverside scene with Big Ben and Westminster. These are existing target compositions. Choose a compatible selfie, then review the generated face and keep the landmark visible in the final crop.'},
      {question:'Does face swapping change the location or outfit?',answer:'The selected target establishes the location, outfit and pose. This workflow swaps the face rather than providing a destination picker or outfit-editing controls. Compare the complete output with the original to check for unintended changes.'},
      {question:'Why does my face look less clear in a wide travel photo?',answer:'A person may occupy only a small part of a wide scene. If the original face has little detail, a sharp selfie cannot guarantee a detailed output. Try a target with a larger face, and inspect the downloaded result rather than only the small preview.'},
      {question:'Can I use my own vacation photo instead of a template?',answer:'Yes. Replace the target with your own supported photo in the editor. Use JPG, PNG or WebP files up to 10 MB each and make sure you have permission to use the photos. A clear, visible face makes the result easier to evaluate.'},
      {question:'Can I add a travel caption in SwapThisFace?',answer:'The face swap editor creates the photo. Download the result and add a caption in a separate text-capable image editor. Keep words away from the face and important landmarks, then check readability at phone size.'}
    ],
    related:[
      {href:'/face-swap-for-memes',label:'Turn a travel scene into a meme',description:'Find caption ideas and a finished photo meme example.'},
      {href:'/realistic-face-swap',label:'Check lighting and facial edges',description:'Use source, target and result comparisons to assess your travel edit.'}
    ]
  },
  {
    slug:'birthday',label:'Birthday photos',title:'Birthday Face Swap Templates — Personalized Photo Greetings',
    description:'Make a birthday photo with your face using cake, balloon and party templates. Explore personalized greeting ideas and tips for choosing the right age and pose.',
    heading:'Birthday face swap templates for a personal photo greeting',
    intro:[
      'Put yourself in the birthday picture with a cake, balloons or a wrapped present already in the scene. Choose a birthday face swap template, add your selfie, and create a photo you can finish with a personal greeting. You can also use another adult’s portrait when you have their permission.',
      'Choose the details before generating: the age on a balloon, the expression, the party hat and the space for words all affect the finished card. Some templates show a specific milestone; others have no large age number, making them easier to pair with your own message.'
    ],
    templateIds:['birthday-gift','birthday-party-hat','birthday-balloons','birthday-confetti','birthday','birthday-25'],
    galleryTitle:'Pick a cake, balloon or milestone birthday scene',
    galleryIntro:'These six original targets include a gift portrait, a cake scene, colorful and pastel balloon backgrounds, plus specific 21st and 25th birthday pictures. The editor changes the face; the props and numbers are already part of the selected composition.',
    steps:[
      {title:'Check the age and layout first',text:'Use the 21 or 25 balloon templates only when those numbers fit the occasion. For another age, choose a target without a large age number and plan to add your own text later. Check that the face and cake will fit your intended card crop.'},
      {title:'Add a face with a matching mood',text:'Upload a clear portrait in JPG, PNG or WebP up to 10 MB. A small smile fits the gift and confetti scenes more closely than a very different expression. Wait for both previews and review the processing notice before generating.'},
      {title:'Finish the greeting after the swap',text:'Compare the face at full size, download the image and add the name or birthday message in a separate image editor. Keep the text clear of eyes, mouth, cake and balloon numbers. Preview it on a phone before sending or printing.'}
    ],
    sections:[
      {title:'Choose between a birthday portrait and a birthday card',paragraphs:[
        'For a birthday profile picture, choose a target with a large face and a background that still reads when cropped. The colorful balloon portrait keeps the face prominent. For a card or invitation, the cake and gift templates provide more context, but you need enough room for the greeting without covering the person or the prop.',
        'A personalized birthday photo does not need a long message. Add a name and a short greeting above or below the image, or create a separate text strip if the scene is busy. The face swap editor does not add lettering, so treat text layout as the final step after choosing a result you are happy with.'
      ]},
      {title:'Make the age and expression fit the occasion',paragraphs:[
        'The gold balloons in the 21st birthday target and silver balloons in the 25th birthday target are fixed parts of those pictures. Face swapping does not rewrite them. If the number does not fit, use a different target rather than relying on a caption to explain away the mismatch. The gift, cake and balloon-only scenes offer more flexible starting points.',
        'Expression carries much of the greeting. Compare the source and target mouths before generating, especially if one has a broad smile and the other has closed lips. With a party hat, inspect the forehead boundary; with loose curls, inspect the cheeks. A close expression match is a useful first choice, but always judge the actual result.'
      ]},
      {title:'Prepare a photo for sharing or a printed birthday card',paragraphs:[
        'For a message or social post, check that the face and greeting are readable without zooming. Avoid compressing the result through several screenshots. Use the downloaded file as your starting point, then export the finished card from your text editor. Keep an uncaptioned copy if you want to try a different message later.',
        'For printing, check the downloaded file’s actual dimensions and the printer’s requirements before choosing the card size. A small web photo stretched over a large print can look soft even when the face swap looks good on screen. Do not assume a template guarantees a particular print resolution; review a proof at the intended size.'
      ]}
    ],
    faqs:[
      {question:'How do I make a birthday photo with my face?',answer:'Choose a birthday template, add your selfie in the face swap editor and generate after reviewing the previews and processing notice. Download the result, then add your greeting in a separate image editor if you want text on the finished card.'},
      {question:'Can I change the age on the birthday balloons?',answer:'Face swapping does not change the printed or balloon age. The 21 and 25 templates retain their original milestone numbers. Choose a target without a large age number when you need a different birthday, then add the appropriate text separately.'},
      {question:'Can I add a name or happy birthday message?',answer:'Add the name or message after downloading, using an editor with text tools. The SwapThisFace studio handles the photo face swap. Place your text outside the face and leave important props visible so the greeting stays easy to read.'},
      {question:'Can I make a birthday edit for a friend?',answer:'Yes, when you have permission to use and process their portrait. Choose a clear source photo with a compatible pose. Share the finished result as a playful edited greeting rather than presenting it as a real photograph of an event.'},
      {question:'Which birthday template works for a profile picture?',answer:'The colorful balloon and confetti portraits keep the face relatively prominent. Preview a square or circular crop before using the result. A cake or gift may be cut off in a tight avatar, so save those wider scenes for a card or post.'},
      {question:'Can I print the birthday face swap?',answer:'You can prepare the downloaded image for a card, but check its pixel dimensions against your printer’s requirements. Inspect a proof at the intended size and keep text sharp. The editor does not promise print quality for every template or enlargement.'}
    ],
    related:[
      {href:'/face-swap-for-memes',label:'Make a playful birthday meme',description:'Learn how to pair a photo edit with a short, readable caption.'},
      {href:'/templates/costumes',label:'Try a costume-themed celebration',description:'Explore royal, western and fantasy scenes for a different party idea.'}
    ]
  },
  {
    slug:'costumes',label:'Costume photos',title:'Costume Face Swap Templates — Cowboy, Royal & Fantasy Photos',
    description:'Put your face in a costume photo with cowboy, royal, pirate and fantasy face swap templates. Choose a character look and match your selfie to its pose and light.',
    heading:'Costume face swap templates: try a different character look',
    intro:[
      'Step into a western portrait, a royal scene or a fantasy character photo with your own face. These costume face swap templates give you a complete outfit and setting to start from. Pick a scene, upload a compatible selfie and review the resulting portrait in the SwapThisFace editor.',
      'Use the collection for a costume idea, an edited party announcement or a character avatar. Hats, crowns, feathers and colored light make each look distinctive, but they also create boundaries worth checking. The notes beside each target explain what to inspect before and after you generate.'
    ],
    templateIds:['cowboy','western-field','royal','pirate-portrait','fantasy-portrait','cyberpunk'],
    galleryTitle:'Choose a western, royal, pirate or fantasy photo',
    galleryIntro:'Browse six original targets: two western compositions, a crowned portrait, a pirate-inspired look, a feathered fantasy portrait and a neon cyberpunk scene. The images below show the costume before your face is added; your selfie determines the identity used in the swap.',
    steps:[
      {title:'Choose the character and face angle',text:'Start with the outfit and setting you want, then check the face. A forward-looking cowboy or cyberpunk target is different from a turned fantasy portrait. Open the full image and note hats, hair or accessories near the eyes and cheeks.'},
      {title:'Pair it with a clear source portrait',text:'Upload one clear face in a supported JPG, PNG or WebP up to 10 MB. Match the head turn and expression where possible. Avoid using a source with its own obstructing mask or heavy makeup if you want an easier comparison of your facial features.'},
      {title:'Inspect the costume boundaries',text:'After reviewing the processing notice and generating, compare your likeness and the edges around hats, hair and scarves. Download the result you like. For an invitation or meme, add the words afterward and keep the costume’s defining details visible.'}
    ],
    sections:[
      {title:'Find a costume photo that suits your idea',paragraphs:[
        'The close cowboy portrait makes the face and hat prominent, while the western-field target includes more of the outfit and setting. Choose the closer composition for an avatar and the wider one when the costume itself matters. A square crop of the wider picture may remove much of the shirt or field, so plan the framing before generating.',
        'The royal portrait gives a formal, restrained mood; the pirate-inspired photo suggests an outdoor adventure. Fantasy feathers and cyberpunk neon create a more stylized look. Those scenes can work for character concepts and playful announcements even when a neutral, everyday portrait is not the goal. Keep your face recognizable within the chosen style.'
      ]},
      {title:'Work around hats, crowns and hair',paragraphs:[
        'A hat brim creates a shadow over the forehead, and a crown adds detail close to the hairline. Both can make a face boundary easier to notice. Choose a source where the eyes and forehead are clear, then inspect the generated transition at full size. A decorative accessory can distract from a mismatch in a small preview.',
        'Braids, loose strands and feathers may cross the sides of the face. In the pirate and fantasy targets, compare those edges with the original before deciding to keep the result. If an obstruction keeps producing an awkward boundary, try a simpler target with more of the cheek exposed. The editor does not offer manual brush controls for rebuilding an edge.'
      ]},
      {title:'Match the style without losing your likeness',paragraphs:[
        'In the cyberpunk scene, blue and orange light are part of the character design. A convincing edit should fit that lighting while still resembling your source. Check the eye spacing, nose and mouth first, then compare the face with the surrounding colored highlights. A normal skin-tone reference alone is not enough to judge a deliberately stylized scene.',
        'For a costume-party post, keep the key silhouette visible: the hat brim, crown or feathered headpiece may tell the story before anyone reads a caption. Add text in a separate image editor after downloading. Use these as clearly edited costume ideas; the tool changes a face in a photo and does not show how a real outfit will fit your body.'
      ]}
    ],
    faqs:[
      {question:'How do I put my face on a costume picture?',answer:'Select a costume template to load its target photo, then upload your portrait as the source. Review the previews and processing notice, generate the swap and compare the result before downloading. Pick a source with a similar face angle for a useful starting point.'},
      {question:'Can I try a cowboy, royal or pirate look?',answer:'Yes. The collection includes western portraits, a crowned royal scene and a pirate-inspired costume. It also includes fantasy and cyberpunk targets. Choose the complete scene you want because the outfit and background are already in the target photo.'},
      {question:'Does the face swap transfer my hairstyle too?',answer:'The target establishes the hairstyle, costume and pose. The source is used for facial identity, so do not expect your entire hairstyle to replace the target’s. Inspect the final hairline, ears and cheek boundaries where the two appearances meet.'},
      {question:'Why is a hat or crown causing an unnatural edge?',answer:'Accessories and their shadows sit close to the forehead and hairline. A different source angle or lighting can make that boundary harder to match. Use a clear source, inspect the full-size result and try a less obstructed target if the same boundary keeps looking wrong.'},
      {question:'Can I use these as Halloween photo templates?',answer:'You can use a western, royal, pirate or fantasy scene for a clearly edited Halloween or costume-party photo. Add your event details after downloading. The gallery supplies photo concepts, not a virtual fitting room or a guarantee of how a physical costume will look.'},
      {question:'Can I upload a different costume photo?',answer:'Yes. Replace the target with a photo you have permission to edit. Choose JPG, PNG or WebP up to 10 MB with a clear visible face. A full mask that hides the eyes, nose and mouth is a difficult starting point for a face swap.'}
    ],
    related:[
      {href:'/templates/birthday',label:'Create a personalized party greeting',description:'Choose cake, balloon and milestone templates for a birthday photo.'},
      {href:'/realistic-face-swap',label:'Inspect lighting and obstructions',description:'Compare examples with glasses, a hand beside the cheek and evening light.'}
    ]
  }
];

export function findTemplateCategory(slug: string) {
  return templateCategories.find(category => category.slug === slug);
}
