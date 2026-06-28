# Ripple Landing Page Plan

## Core Positioning

Ripple helps e-commerce brands and early-stage startups find, evaluate, and contact high-trust micro-influencers without spending hours manually searching, guessing deal terms, and writing messages that barely get replies.

The landing page should make one promise feel obvious:

**Turn one store link into a wave of creator partnerships.**

The page should feel premium, fluid, and intelligent. The name "Ripple" gives the brand a natural visual language: water, waves, signal propagation, momentum, depth, and small actions becoming larger outcomes. The design should use that metaphor without becoming beachy or childish. Think clean ocean-tech: luminous water surfaces, subtle refraction, glassy UI panels, flowing scroll transitions, and data points moving like currents.

Every interactive moment should help explain the product or make the value feel more obvious. The landing page should not add 3D or motion just because it looks cool. Each interaction should do at least one of three things:

- Clarify what Ripple does.
- Show why Ripple is better than manual creator outreach.
- Push the user toward scanning their store or joining the waitlist.

The page should be built around five proof moments:

1. `Paste store link` -> Ripple understands the business.
2. `Manual creator search` -> Ripple turns scattered work into an organized pipeline.
3. `Creator cards` -> Ripple evaluates quality beyond follower count.
4. `Deal calculator` -> Ripple helps brands know what to offer.
5. `AI outreach` -> Ripple writes personalized messages that sound human.

Everything else should support those moments. If a section, animation, or visual does not make one of those clearer, shrink it or remove it.

The landing page should also follow four conversion rules:

1. **5-second clarity:** Above the fold, a random visitor should immediately know Ripple finds and contacts high-fit micro-influencers for e-commerce brands and startups.
2. **Message match:** Any ad, social post, or pitch that sends traffic to the page should use the same language as the hero. If the ad says `Find high-trust micro-influencers from one store link`, the hero should say the same thing.
3. **Low-friction input:** Do not make users fill out a long form. Start with one URL input, then use short multi-step choices after the scan.
4. **One primary path:** The page should have one dominant CTA: scan a store. Avoid navigation or secondary links that distract from that action.

The guiding design philosophy: this page is not art first. It is a strategic story that moves the user toward one action: scanning their store. The ocean visuals, WebGL, typography, and interactions only earn their place if they make that story clearer.

External design systems and references to adopt:

- **Taste Skill:** Use it as an anti-generic quality bar. The page should read the brief, infer Ripple's exact audience and mood, and avoid templated AI landing-page defaults.
- **Impeccable:** Use its design-vocabulary mindset for critique: typeset, polish, colorize, layout, animate, adapt, and detect visual "slop" before considering the page done.
- **Design Motion Principles:** Use its motion restraint. Ask "should this animate at all?" before adding movement, then polish the few animations that survive.
- **Frontend Design Skill:** Treat the hero as the thesis. Give Ripple one memorable signature element, then keep the rest disciplined and product-focused.

If these are installed as actual tools later, use them as review/check systems. The product strategy in this document still wins over any generic style recommendation.

## Audience

Primary users:

- E-commerce founders who need more authentic growth channels.
- Startup teams launching a production-ready app or product.
- Small marketing teams that cannot afford slow manual influencer research.
- Brands tired of scripted UGC that feels fake or low-trust.

The page should speak to their pain directly: they do not want another generic influencer database. They want someone to figure out who fits, what to offer, and what to say.

## Design Scheme

### Visual Direction

The site should feel like an immersive ocean interface. The best reference is not a literal beach or underwater scene, but an abstract digital ocean: moving caustics, rippling typography, soft reflections, and floating product/interface elements.

Use a full-bleed WebGL canvas in the hero and selected later sections. The 3D should support the story:

- A single ripple starts from the store URL input.
- It expands into creator profile nodes.
- Nodes organize into currents based on niche, audience quality, and deal fit.
- Selected creators flow into outreach messages and campaign results.

The design should feel alive but usable. The product is a serious B2B tool, so the interface needs clarity, contrast, and legible dashboard previews. Avoid long stretches of abstract water, particles, or camera movement with no product explanation attached.

Visual hierarchy matters more than visual complexity. The hero should have enough whitespace and contrast that the headline, subheadline, and URL CTA are impossible to miss.

The page's signature element should be the store-link ripple: a single URL input that visibly becomes creator analysis. Spend the visual risk there. Keep the surrounding sections cleaner, sharper, and easier to understand.

Use familiar mental models where they help conversion:

- Logo belongs at the top left.
- Primary CTA belongs in the hero and can repeat later.
- Buttons should look unmistakably clickable.
- Inputs should look like inputs.
- More unique details should come from micro-interactions, not from making the basic UI confusing.

Design around realistic content. Creator names, store URLs, campaign goals, and dashboard labels may be long, uneven, or messy. Mockups should use realistic data so the layout does not only work with perfect placeholders.

### Color Palette

Base colors:

- Deep navy: `#071923`
- Midnight teal: `#082F35`
- Ocean blue: `#0B6E8F`
- Electric aqua: `#31D6C9`
- Seafoam: `#B9F5E8`
- Soft white: `#F4FBFA`
- Ink gray: `#162426`

Accent colors:

- Coral for warnings, reply status, and high-attention CTAs: `#FF6B5F`
- Lime/aqua for positive match scores: `#A7F06D`
- Pale blue for neutral data surfaces: `#D7F4FF`

Avoid making the entire page a blue gradient. Use deep ocean tones as the atmosphere, then contrast with white interface cards, black text, coral actions, and green/aqua performance signals.

Use a 60-30-10 balance:

- 60% neutral surfaces and readable text tones.
- 30% ocean/teal brand atmosphere.
- 10% high-contrast accents for CTAs and status.

Avoid pure black and pure white where possible. Use softened darks and off-whites so the page feels premium rather than harsh.

Semantic color rules:

- Aqua/blue: trust, analysis, active product intelligence.
- Green: strong match, healthy engagement, success.
- Yellow: caution, uncertain fit, review needed.
- Coral/red: risk, low sentiment, fake follower warning, destructive or urgent states.

If charts or score spectrums are used, colors should have balanced perceived brightness. Use OKLCH-style thinking so one metric color does not accidentally overpower the others.

### Typography

Use a strong modern sans serif for headlines, ideally something with a slightly editorial shape. The hero headline should be large and confident, but the dashboard/product sections should use tighter, smaller UI text.

Suggested pairing:

- Display: Satoshi, Neue Montreal, or General Sans
- Body/UI: Inter, Geist, or Manrope

Headlines should be short and memorable. Body copy should sound founder-to-founder, not corporate.

Typography rules:

- Use one high-quality sans serif unless there is a strong reason to add a display face.
- Limit the landing page to roughly six font sizes.
- Hero/headline line-height should be tight, around 110%-120%.
- Do not let decorative tracking hurt readability. Clarity beats style.
- Dashboard preview text should stay compact and functional, generally below 24px.

Copy should focus on how Ripple helps the user, not just what technology it has. Prefer `Know what to offer creators` over `AI-powered deal optimization`.

### Structure and Spacing

Use a 4px/8px spacing rhythm for padding, gaps, and layout dimensions. This keeps the page feeling intentional.

White space is part of the design. Do not cram multiple explanations into one viewport. Each section should have one main idea, one main visual, and one next action or takeaway.

Move beyond generic side-by-side layouts when it helps the story. Good options:

- Stacked hero with the URL input as the obvious center.
- Product mockups that pin and change as the user scrolls.
- Bento-style proof blocks only when each block teaches a different value.
- Full-width bands for major story shifts.

Avoid cards inside cards. Use framed cards for repeated items like creator profiles, but page sections should feel open and deliberate.

Anti-generic layout rules:

- Do not default to a standard SaaS hero with a floating dashboard screenshot and vague gradient background.
- Do not use meaningless numbered markers unless the content is truly sequential.
- Do not use decorative bento blocks unless each block explains a distinct product value.
- Do not let the page become a stock "AI tool" layout. Ripple's specific world is creator discovery, audience trust, outreach, and deal strategy.

### Motion Language

Motion should feel like water pressure and momentum:

- Smooth scroll with subtle inertia.
- Hover states that create small circular ripples.
- Creator cards drifting into place like objects in a current.
- Match scores filling like rising water.
- Section transitions that feel like diving deeper into the product.
- Text reveals using vertical masking, not flashy spins.

Do not overanimate the dashboard previews. The product UI needs to feel dependable. If an animation delays comprehension, make it shorter or remove it.

Every interactive element needs feedback states:

- Default
- Hover
- Active/pressed
- Disabled/loading

Use motion for feedback and understanding:

- Skeleton loaders while the store scan is "running."
- Streaming text for the AI outreach draft.
- Chips sliding or locking into place when selected.
- Score meters filling when creator quality is analyzed.

The page can have one bespoke surprise detail, such as a cursor ripple that reveals creator nodes or a hover that sends tiny waves through selected cards. Keep it small enough that it rewards curiosity without hijacking the product explanation.

Motion quality bar:

- Cut motion that only makes static content enter the screen.
- Avoid pulsing indicators, hover-scale-on-everything, stagger spam, bouncy springs on utility actions, blur-everywhere entrances, and uniform fade-ins.
- Use faster, restrained transitions for utility/product actions.
- Save more expressive motion for the signature store-link ripple and creator-network reveal.
- Respect reduced-motion preferences.

### Interaction Principles

The landing page should include interactive sections, but every one should have a clear job. The strongest interactions are mini product demos, not decorative effects.

Use interaction to let users experience the workflow:

- Paste a store link and watch a scan preview begin.
- Drag or select creator cards and see a campaign list form.
- Toggle quality metrics and watch low-quality creators fade out.
- Adjust deal assumptions and see the recommended offer change.
- Switch dashboard tabs and understand how campaigns are managed after outreach.

Avoid interactions that only exist as visual tricks. If an animation does not explain scanning, matching, scoring, outreach, or campaign tracking, it should be simplified or removed.

Show the work whenever Ripple makes an AI recommendation. Users should see a short logic trail, not a mysterious black box. Example:

`Store scan -> Product category -> Audience profile -> Creator fit -> Suggested offer -> Drafted message`

This makes the AI feel trustworthy and collaborative.

Before implementation, run a design critique pass with this checklist:

- Does the hero explain the product in five seconds?
- Is the main CTA visually dominant and repeated consistently?
- Is each animation tied to scan, match, score, deal, outreach, or tracking?
- Does the layout feel specific to Ripple, not any AI SaaS product?
- Are type, spacing, and color choices deliberate rather than defaults?
- Is there exactly one memorable signature interaction?

## Section 1: Hero

### Goal

Immediately explain what Ripple does and give users one obvious first action: paste their store or website link. This section must pass the 5-second test.

### Layout

Full viewport, but leave a hint of the next section visible at the bottom. Use a full-bleed WebGL ocean surface as the background. The camera should be close to the water at first, with a subtle ripple forming behind the main input.

Hero content should be centered but not inside a generic card. Keep the composition clean: headline, subheadline, URL input, CTA, and one short proof line. No large nav menu, no competing links, no clever-but-vague copy.

The URL input should behave like a prompt-first AI interface. It should feel like the user can immediately give Ripple context and enter the product, not like they are filling out a lead form.

Hero thesis:

The top section must communicate the whole product in miniature: paste a store link, Ripple analyzes the business, finds quality creators, and drafts outreach. The ocean visual should dramatize that transformation, not replace the explanation.

### Copy Direction

Best headline direction:

`Find and contact high-trust micro-influencers from one store link.`

Alternative headline options:

- "Find high-fit micro-influencers without hours of manual outreach."
- "Turn your store link into a targeted creator campaign."
- "Discover micro-influencers your customers already trust."

Subheadline:

`Ripple scans your e-commerce store or startup website, matches creators by audience quality and brand fit, recommends deal terms, and drafts personalized outreach.`

Primary input:

Placeholder: `Paste your store or website link`

CTA:

`Scan my store`

Secondary proof line:

`Built for e-commerce brands and startups that want authentic creator partnerships, not scripted UGC.`

Avoid hero copy that is too poetic on its own:

- `Turn your ripple into a wave`
- `Start your first ripple`
- `Make waves with creators`

These can be used as supporting brand lines later, but not as the main headline because they do not explain the product fast enough.

### Interaction

When the user focuses the URL input, a small ripple should spread from the input into the background. When they type or paste a link, creator dots begin appearing faintly in the distance. This should communicate the core product idea: one website link starts the discovery process.

Clicking the CTA should trigger a transition where the ripple expands and pulls the user downward into the next section. The interaction should feel like the user's store link is becoming a creator network, not just like a fancy page transition.

This is proof moment 1: the user should immediately understand that Ripple begins by scanning their store.

The input should be the only form field above the fold. Do not ask for email, company size, audience, budget, or campaign details yet.

If the user enters a URL, show immediate perceived progress:

- `Scanning product pages`
- `Identifying audience`
- `Checking creator categories`
- `Estimating deal range`

This should happen as a preview even if the real product is not connected yet.

### Visual Elements

- Full-screen animated water surface or shader-based ripple field.
- Floating tiny creator nodes far in the background.
- A glassy but sharp URL input with a clear CTA.
- Minimal top bar: logo left, one CTA right. Avoid full navigation in the MVP.
- Professional icons from Lucide or a similar icon set. Do not use emojis in the interface.

### Message Match Notes

Any ad or social post should point to this same promise. Good ad-to-hero message examples:

- Ad: `Find high-trust micro-influencers from one store link.` -> Hero: `Find and contact high-trust micro-influencers from one store link.`
- Ad: `Stop manually DMing creators.` -> Hero support copy should mention `without hours of manual outreach.`
- Ad: `AI creator outreach for e-commerce brands.` -> Hero subheadline should explicitly say `e-commerce store or startup website.`

The hero should not need the rest of the page to make sense. The rest of the page exists to prove the hero claim.

## Section 2: The Problem

### Goal

Make the pain feel specific and urgent. Brands waste hours searching, guessing, and sending cold messages with tiny response rates.

### Layout

Use a split composition with text on one side and a visual "manual workflow" on the other. The visual should show messy floating tasks being swallowed by a current:

- Search TikTok
- Check comments
- Guess audience fit
- Write DM
- Negotiate price
- Track replies
- Hope they post

### Copy Direction

Section headline:

`Influencer outreach is still way too manual.`

Supporting copy:

`Most teams spend hours finding creators, checking if their audience is real, guessing what deal to offer, and writing messages one by one. Then only a small fraction respond.`

Key stat callouts:

- `Hours spent searching`
- `Low reply rates`
- `Hard-to-verify audiences`
- `Scripted content that does not convert`

### Interaction

As the user scrolls, the messy task labels should drift apart, then get pulled into a single organized Ripple pipeline. This interaction should teach the before/after: manual outreach is scattered, Ripple turns it into a workflow.

This is proof moment 2: the user sees exactly what Ripple replaces.

## Section 3: The Ripple Solution

### Goal

Explain the product in one clear flow: scan, match, score, outreach, track.

### Layout

Create a horizontal or vertical product journey with five stages. Each stage should have a small live-feeling UI preview.

Stages:

1. `Scan your store`
2. `Understand your audience`
3. `Match creators`
4. `Generate outreach`
5. `Track campaigns`

Each stage should be short and concrete. Avoid abstract labels like `Activate influence` or `Create momentum`; they sound nice but reduce clarity.

### Copy Direction

Headline:

`One link becomes a creator strategy.`

Supporting copy:

`Ripple reads your website, identifies what you sell, estimates who buys it, suggests campaign angles, and finds creators whose audiences are likely to care.`

### Visual Treatment

Each step should be connected by a moving ripple line, like signal waves passing through water. Use small UI components rather than giant cards:

- Store analysis chip
- Audience profile panel
- Creator match card
- AI message draft
- Campaign performance graph

### Interaction

On scroll, the active step lights up and the WebGL background changes from one ripple to multiple currents. Each step should reveal a concrete product output, so the user understands that Ripple is not just "AI for influencers" but a sequence: scan, audience understanding, creator matching, outreach, and tracking.

This section should move quickly. It is the table of contents for the product, not a long cinematic interlude.

## Section 4: Store Scan / Onboarding Preview

### Goal

Show the first "aha": the user pastes a link and Ripple understands the business.

### Layout

Large product UI mockup. It should look like a scan result page, not a marketing card.

Show extracted fields:

- Product type
- Price range
- Target buyer
- Brand tone
- Category
- Campaign goal
- Estimated RPM or CPM range

Include editable fields to imply control.

### Copy Direction

Headline:

`Ripple learns your product before it recommends creators.`

Supporting copy:

`The platform analyzes your store or app, then lets you refine the audience, campaign demographics, values, lifestyle signals, and deal preferences before matching begins.`

### Design Notes

This section should use a lighter ocean surface background, almost like sunlight entering shallow water. The UI panel can be mostly white with dark text and aqua highlights.

### Interaction

As the scan completes, skeleton loading bars become real fields. A small "estimated RPM" meter fills up based on price and campaign assumptions. The user should be able to edit at least one visible assumption in the mockup, such as product price or target customer, and see the recommendation update. This makes the product feel useful and explainable.

This is proof moment 1 expanded: Ripple does not just accept a link; it turns the link into useful campaign context.

Use low-friction controls. Most edits should be clickable options, segmented controls, sliders, or chips instead of blank text fields. Example:

- Product type: `Skincare`, `App`, `Fashion`, `Fitness`, `Other`
- Campaign goal: `Awareness`, `Conversions`, `UGC`, `Launch`
- Target audience: selectable age and lifestyle chips

Show the work here:

- `Detected product: skincare starter kit`
- `Likely buyer: women 18-30 interested in clean beauty`
- `Price range: $38-$52`
- `Suggested campaign goal: first-purchase conversions`

The scan should feel transparent, editable, and fast.

## Section 5: Creator Matching

### Goal

Make the matching system feel smarter than a database. This is a core product differentiator.

### Layout

Use a grid or carousel of creator cards over a dark ocean background. Cards should have a strong visual hierarchy:

- Profile image
- Name
- Platform
- Followers
- Average views
- Average likes
- Content style
- Audience quality
- Fake follower risk
- Comment sentiment quality
- Compatibility score

### Copy Direction

Headline:

`Find creators with real audience pull.`

Supporting copy:

`Ripple looks past follower count and checks engagement quality, comment sentiment, audience trust, content style, and campaign fit.`

Microcopy examples:

- `Comment Sentiment Quality`
- `Audience Trust`
- `Fake Follower Risk`
- `Deal Fit`
- `Style Match`

### Interaction

Cards should feel tactile:

- Hover creates a small ripple around the card.
- Selecting a creator changes the circle selector into a checkmark.
- Selected cards drift into a "campaign current" at the top.
- A `Send DM` action appears once creators are selected.

This interaction should show the user what "better matching" means. Add a simple filter or toggle such as `Hide low sentiment` or `Prioritize high trust`, then visually remove weaker creators. That makes the quality metrics feel like decision tools, not just labels.

This is proof moment 3: Ripple finds better creators by evaluating audience quality, not just follower count.

Keep selection obvious. Use one consistent selected state and one clear bulk action: `Draft outreach`. Do not show too many competing actions on every card.

Use clear signifiers:

- A circular selector means selectable.
- A lock icon means premium/deeper insight.
- A warning color means review the creator carefully.
- A green score means high confidence.

Users should not need instructions to understand the cards.

### Premium Feature Hint

Some deeper insights should be visibly locked:

- `Full compatibility breakdown`
- `Recommended deal structure`
- `Predicted response likelihood`

Use a tasteful lock state, not an annoying paywall. The landing page should show that there is more value behind the product.

## Section 6: Deal Strategy

### Goal

Explain that Ripple does not just find creators. It helps decide what to offer them.

### Layout

Three deal cards or tabs:

- Flat fee
- CPM with cap
- Base fee plus performance bonus

Beside them, show a calculator-like panel using product price, estimated margin, and expected views to recommend a viable offer.

Keep this visually simple. This is not a finance spreadsheet. It should answer one question: "What should I offer this creator?"

### Copy Direction

Headline:

`Know what to offer before you send the pitch.`

Supporting copy:

`Ripple estimates creator economics from your product price, target RPM, and campaign goal so you can offer deals that are attractive to creators and still make sense for your business.`

### Visual Treatment

Use wave height as a metaphor for upside:

- Base fee as the waterline
- Performance bonus as the rising wave
- CPM cap as a marked ceiling

### Interaction

Let users adjust simple assumptions like product price, margin, or expected views. The recommended deal structure should update immediately. This explains why Ripple is valuable after matching: it helps brands avoid guessing what to offer.

This is proof moment 4: Ripple helps brands make a better offer before sending outreach.

Use sliders and option buttons where possible. Avoid a spreadsheet-like calculator with too many fields.

Use semantic colors carefully: green for viable offer, yellow for thin margin, coral for risky/unprofitable offer.

## Section 7: Outreach and Personalization

### Goal

Show the AI-generated pitch panel and emphasize that messages are personalized without sounding robotic.

### Layout

A selected creator card on the left, message composer on the right. The message should reference the creator's niche/style and the brand's campaign angle.

Show controls:

- Tone: casual, founder-written, polished
- Deal terms
- Campaign angle
- Talking points
- Send or save draft

### Copy Direction

Headline:

`Personalized outreach, written for the creator.`

Supporting copy:

`Ripple uses the creator's content style, your brand voice, and your deal terms to draft messages that feel specific, not spammed.`

### Interaction

As the user scrolls, the message types itself in a restrained way. Highlight specific personalized phrases that came from creator analysis. Add small source labels like `from creator style`, `from campaign goal`, and `from deal terms` so the user sees why the message is personalized.

Important trust note:

The page should make it clear that users connect their TikTok or Instagram account and approve sending permissions. Ripple should feel like an assistant, not a shady spam tool.

This is proof moment 5: Ripple turns creator analysis and deal strategy into a message that feels specific.

Use AI-startup trust patterns:

- Stream the draft text in.
- Show a short reasoning trail beside it.
- Let the user toggle tone with buttons instead of rewriting manually.
- Make the creator-specific details visible.

The CTA after this section should still lead to the same path: `Scan my store` or `Start with my store link`. Avoid switching to unrelated CTAs like `Learn more`.

## Section 8: Authentic Content Edge

### Goal

Differentiate Ripple from scripted UGC marketplaces, but keep the section tightly connected to the product.

### Layout

Editorial section with strong copy and a creator video-style visual grid. Use mock creator clips or abstract video cards showing different formats:

- Product review
- Day-in-the-life
- Tutorial
- Problem/solution story
- Honest founder discovery

### Copy Direction

Headline:

`Less script. More trust.`

Supporting copy:

`Ripple gives creators the right angle and talking points, then leaves room for their real voice. The result is content that feels native to their audience instead of another forced ad read.`

Key bullets:

- Creator-specific angles
- Brand-safe talking points
- Flexible incentives
- Authentic formats

### Design Notes

This section can feel more human and less data-heavy. Use warmer light, coral accents, and creator imagery. Do not let it become vague brand philosophy; it should clearly show how Ripple gives creators better briefs.

### Interaction

Let users switch between a scripted UGC example and a Ripple-style creator brief. The scripted version should feel generic. The Ripple version should show talking points, creator-specific angle, and room for creative freedom. This directly explains the authenticity edge.

If this section feels too long in the MVP, merge it into the outreach section as a comparison panel.

## Section 9: Dashboard Preview

### Goal

Show that Ripple becomes the command center after outreach is sent. This is useful, but it is secondary to the first five proof moments.

### Layout

Large dashboard mockup with three tabs:

1. `Discovery`
2. `Campaigns`
3. `Inbox`

Each tab should be previewed as the user scrolls.

Use real-feeling data and micro-charts instead of generic empty charts. For example, show small trend lines, creator status chips, reply counts, and view totals. Rich, specific data makes the product feel credible.

### Discovery Tab

Show filters for niche, platform, follower range, engagement rate, sentiment quality, price estimate, and saved campaigns.

### Campaigns Tab

Show active campaigns with:

- Live videos
- Total views
- Engagement
- Creator status
- Cost per result
- Performance trend

### Inbox Tab

Show two columns:

- `Pending Approval`
- `Active Chats`

Include creator status labels:

- Pitch sent
- Creator replied
- Product shipped
- Product received
- Agreement generated
- Content posted

### Copy Direction

Headline:

`Track every creator relationship in one place.`

Supporting copy:

`From discovery to DMs to shipped products and active campaigns, Ripple keeps the full creator workflow organized.`

### Interaction

The dashboard should stay pinned while the tab content changes on scroll. The background water should calm down here, signaling control and clarity. The interaction should prove that Ripple is not only a discovery tool; it manages the full campaign after messages are sent.

For the first version, keep this section compact. It should reassure users that Ripple has a real workflow after sending messages, without pulling attention away from scan, match, deal, and outreach.

Do not add dashboard navigation that feels like a second website. Use tabs only inside the product mockup.

Secondary settings, billing, or account details should not appear on the landing page mockup. Keep the dashboard focused on creator discovery, campaigns, and inbox.

## Section 10: Follow-Through Mini-Panel

### Goal

Briefly address a practical fear: creators ghosting, taking free product, or unclear expectations.

### Layout

This should be a compact panel inside or directly after the dashboard section, not a full major section in the MVP. Show a simple agreement generation flow:

- Creator accepted
- Terms confirmed
- Deliverables listed
- Timeline set
- Agreement generated
- Product tracking enabled

### Copy Direction

Headline:

`Keep campaigns from drifting away.`

Supporting copy:

`When a creator replies, Ripple helps turn the conversation into clear terms, deliverables, timelines, and product status tracking.`

### Design Notes

Use a calm, structured layout. This section should build trust and make the product feel operationally useful.

### Interaction

Show a creator moving from `Replied` to `Agreement generated` to `Product received` to `Posted`. The interaction should answer a practical buyer question: "What happens after someone says yes?"

If the page starts feeling too long, cut this down to one dashboard status row.

## Section 11: Pricing / Business Model Teaser

### Goal

Introduce the freemium/pay-per-value model only if it helps users understand how to start. Since pricing is not final, this should stay short.

### Layout

Avoid a large pricing table in the MVP. Use a small strip or short section with three simple ideas:

- `Start Free`
- `Unlock Creator Insights`
- `Scale Outreach`

Since the business model is still flexible, keep language directional rather than specific.

### Copy Direction

Headline:

`Start with a scan. Pay when you need deeper reach.`

Possible model language:

- Free store scan and limited creator discovery.
- Paid deep compatibility scores and deal recommendations.
- Pay per contacted creator or per successful contact.
- Team plans for ongoing campaign management.

### Design Notes

Do not let pricing dominate the page. The CTA should still be to paste a store link or join the waitlist. If this creates uncertainty, remove it from the first version and mention `Start with a free scan` near the final CTA instead.

For MVP, the cleanest version is probably a single line near the CTA:

`Start with a free scan. Unlock deeper creator insights when you're ready to contact creators.`

## Section 12: Final CTA

### Goal

Bring the user back to the first action with more confidence.

### Layout

Return to the ocean ripple visual from the hero, but now the single ripple has become a field of creator nodes.

### Copy Direction

Headline:

`Find your first high-fit creators.`

Supporting copy:

`Paste your store link and see how Ripple would scan your business, match creators, and draft outreach.`

CTA:

`Scan my store`

Secondary CTA:

`Join the waitlist`

The primary CTA should be visually dominant. The waitlist option should be secondary and quieter.

### Interaction

The final CTA should create a strong ripple animation on hover. If the user pasted a link earlier, keep it remembered in the final input. This should close the loop: the same action from the hero returns after the user now understands why scanning their store matters.

## Suggested Page Flow

1. Hero with URL input
2. Problem
3. Product flow overview
4. Store scan preview
5. Creator matching
6. Deal strategy
7. Outreach composer
8. Authentic content comparison
9. Compact dashboard preview
10. Optional follow-through mini-panel
11. Optional pricing teaser
12. Final CTA

For the MVP, the page can be even tighter:

1. Hero
2. Problem
3. Store scan
4. Creator matching
5. Deal strategy
6. Outreach composer
7. Compact dashboard
8. Final CTA

This MVP flow should use one repeated CTA: `Scan my store`. The page can include a quieter `Join the waitlist` option, but it should not compete visually.

## WebGL / Three.js Ideas

The 3D system should be designed around product explanation. Use Three.js as a storytelling layer that visualizes the journey from store link to creator campaign. Do not let the WebGL scene compete with the product UI.

### Hero Ripple Shader

Use a full-screen plane with a water/refraction shader. The URL input triggers ripples by passing pointer/input coordinates into shader uniforms. This is the signature visual.

### Creator Node Field

Use small particles or billboards representing creators. They begin scattered, then cluster by audience fit and campaign relevance.

### Scroll-Driven Camera

Use scroll progress to move the camera through the product story:

- Surface ripple in hero
- Dive through messy manual tasks
- Follow current into creator network
- Rise into organized dashboard

Keep scroll-driven camera movement short and purposeful. The user should never have to wait through a scene to understand what Ripple does.

### Product UI Layer

Keep real UI as HTML/CSS above the canvas. Use Three.js for atmosphere, transitions, and abstract data visualization. This keeps the site usable and easier to build.

Use "luxury glass" selectively:

- Semi-transparent panels over ocean backgrounds.
- One-pixel borders.
- Subtle inner shadows.
- Soft background blur.

Do not make everything glassy. Important text and form controls need strong contrast.

Use a detection/audit mindset before shipping:

- Check for cramped padding.
- Check for weak contrast.
- Check for tiny touch targets.
- Check for skipped heading hierarchy.
- Check for repeated generic gradients.
- Check for line lengths that are too long.
- Check for motion that feels like a template.

### Performance Rules

- Cap device pixel ratio on mobile.
- Provide static or video fallback for mobile.
- Lazy-load heavy 3D assets after the hero becomes interactive.
- Prefer shader planes and particles over heavy 3D models unless a model adds real meaning.
- Make mobile clarity the priority. If WebGL hurts readability or speed, use a simplified static or video background.

## Brand Voice

Ripple should sound clear, confident, and slightly energetic. Avoid corporate marketing language.

Good:

- `Find and contact high-trust micro-influencers from one store link.`
- `Scan your store. Match creators. Draft outreach.`
- `Find creators your customers already trust.`
- `One link becomes a creator strategy.`
- `Less script. More trust.`
- `Know what to offer before you send the pitch.`

Avoid:

- `Turn your ripple into a wave` as the main headline
- `Revolutionizing influencer marketing with AI`
- `End-to-end creator economy solution`
- `Leverage synergies`
- `Unlock unprecedented growth`
- Standard emojis as UI decoration
- Clever labels that hide what the product actually does

## MVP Landing Page Scope

For the first build, prioritize:

1. Hero with animated ripple background and URL input.
2. Problem section.
3. Store scan preview.
4. Creator matching mockup with quality filters.
5. Deal calculator.
6. Outreach composer mockup.
7. Compact dashboard preview.
8. Final CTA.

The first version does not need every advanced 3D transition. It needs one memorable visual system, clear product storytelling, and a few interactions that make the product click.

Highest-value MVP interactions:

1. URL input triggers scan/ripple preview.
2. Creator cards can be selected and filtered by quality.
3. Deal calculator changes when assumptions change.
4. Outreach message highlights where personalization came from.
5. Dashboard tabs switch between discovery, campaigns, and inbox.

Form-friction rules:

- Ask for only the store URL first.
- After the scan preview, use multi-step choices rather than one long form.
- Prefer clicking to typing.
- Ask for email only after the visitor has seen value, such as after the scan preview or creator match preview.
- Keep the CTA text consistent across the page.

Professional UI checklist:

- Use Lucide or another polished icon set.
- Keep buttons and inputs on a consistent 4px/8px spacing system.
- Make CTAs visually dominant with strong contrast.
- Give every clickable element hover, active, disabled, and loading states.
- Use realistic content in mockups.
- Use white space to guide the eye.
- Keep secondary controls tucked away or visually quiet.
- Spend boldness in one place: the store-link-to-creator-network interaction.
- After designing a section, remove one unnecessary decorative element.

## Main Landing Page Message

Ripple is not just influencer search. It is the workflow between a product and the people most likely to sell it authentically.

The landing page should make users feel:

- This saves me time.
- This finds better creators than I could manually.
- This helps me avoid fake engagement.
- This writes better outreach than mass DMs.
- This keeps campaigns organized after someone replies.

If the page communicates those five things with a beautiful ocean-inspired interface, the concept will feel much more real.
