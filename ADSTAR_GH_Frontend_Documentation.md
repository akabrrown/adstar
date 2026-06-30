# ADSTAR GH — Frontend Documentation
## Public Website · Next.js + TypeScript

**Version:** 1.0  
**Stack:** Next.js 14, TypeScript, TailwindCSS  
**Colour System:** Orange `#F97316` / White `#FFFFFF` / Near-black `#111111`  
**Scope:** Public-facing pages only. No admin, no dashboard.

---

## 1. Design System

### 1.1 Colour Tokens

| Token | Hex | Usage |
|---|---|---|
| `brand-orange` | `#F97316` | Primary CTAs, accents, highlights |
| `brand-orange-dark` | `#C2410C` | Hover states on orange elements |
| `brand-orange-light` | `#FED7AA` | Subtle backgrounds, badges |
| `white` | `#FFFFFF` | Page backgrounds, card surfaces |
| `ink` | `#111111` | Body text, headings |
| `ink-muted` | `#6B7280` | Subtext, captions, metadata |
| `surface` | `#F9FAFB` | Section backgrounds (off-white) |
| `border` | `#E5E7EB` | Dividers, card borders |

### 1.2 Typography

```
Display / Hero:   font-black, tracking-tight, 56–72px
Section Heading:  font-bold, 36–48px
Subheading:       font-semibold, 24–30px
Body:             font-normal, 16–18px, leading-relaxed
Caption / Label:  font-medium, 12–14px, uppercase, tracking-wide
```

Use a geometric sans-serif. Recommended: **Inter** or **Plus Jakarta Sans** (Google Fonts, free).

### 1.3 Spacing Scale

Follow Tailwind's default 4px base. Key breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`.

### 1.4 Component Tokens

| Component | Style |
|---|---|
| Primary Button | `bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-700` |
| Secondary Button | `border-2 border-orange-500 text-orange-500 px-6 py-3 rounded-xl font-semibold hover:bg-orange-50` |
| Card | `bg-white rounded-2xl border border-gray-200 shadow-sm p-6` |
| Badge | `bg-orange-100 text-orange-700 text-xs font-medium px-3 py-1 rounded-full` |
| Section (light) | `bg-white py-20` |
| Section (surface) | `bg-gray-50 py-20` |
| Section (dark) | `bg-[#111111] text-white py-20` |

---

## 2. Page Map

| Route | Page Name | Priority |
|---|---|---|
| `/` | Home | P1 |
| `/how-it-works` | How It Works | P1 |
| `/for-advertisers` | For Advertisers | P1 |
| `/for-owners` | For Billboard Owners | P1 |
| `/billboards` | Browse Billboards | P1 |
| `/billboards/[id]` | Billboard Detail | P1 |
| `/about` | About Adstar GH | P2 |
| `/contact` | Contact | P2 |
| `/pricing` | Pricing | P2 |
| `/blog` | Blog / News | P3 |
| `/blog/[slug]` | Blog Post | P3 |
| `/faq` | FAQ | P3 |

---

## 3. Shared Layout Components

### 3.1 `<Navbar />`

**File:** `components/layout/Navbar.tsx`

**Behaviour:**
- Sticky on scroll (adds `bg-white shadow-sm` on scroll past 60px, transparent at top on hero pages)
- Mobile: hamburger → full-screen slide-down menu
- Desktop: horizontal nav links + CTA button

**Structure:**
```
[Logo: ADSTAR GH wordmark in orange]   [Nav links]   [List Your Billboard (ghost)] [Get Started (orange)]
```

**Nav links:**
- How It Works
- For Advertisers
- For Owners
- Browse Billboards
- About

**Notes:**
- Logo: bold wordmark, "ADSTAR" in orange, "GH" in near-black or a slightly lighter weight
- Active link: orange underline or orange text
- On mobile, CTA buttons stack below nav links

---

### 3.2 `<Footer />`

**File:** `components/layout/Footer.tsx`

**Structure (4 columns):**

| Column | Content |
|---|---|
| Brand | Logo, tagline: *"Ghana's Intelligent Outdoor Advertising Network"*, social links |
| Platform | Home, How It Works, Browse Billboards, Pricing |
| Company | About, Blog, Contact, FAQ |
| For Owners | List Your Billboard, Owner Portal Login, Partnership Models |

**Bottom bar:** `© 2025 Adstar GH. All rights reserved.` · Privacy Policy · Terms of Service

**Style:** Dark background `#111111`, white text, orange link hovers

---

## 4. Page Specifications

---

### 4.1 Home Page `/`

**Goal:** Communicate what Adstar GH is and convert visitors to sign up or browse.

---

#### Section 1 — Hero

**Layout:** Full viewport height. Background: dark `#111111` with a subtle orange radial gradient glow from bottom-left. Foreground text left-aligned on desktop, centred on mobile.

**Content:**
```
[Eyebrow badge]     Ghana's #1 Billboard Platform

[H1 Headline]       Put Your Brand
                    Where Ghana Looks.

[Subtext]           Adstar GH is the intelligent outdoor advertising
                    network connecting businesses to premium billboard
                    locations across Ghana — powered by AI.

[CTAs]              [Browse Billboards →]   [List Your Billboard]

[Trust bar]         500+ Screens  ·  50+ Cities  ·  AI-Verified Campaigns
```

**Visual:** Right side — a stylised map of Ghana with glowing orange dots representing billboard locations. Animate dots in on load (stagger fade-in).

**Notes:**
- H1 is white, "Ghana Looks" in orange
- Subtext in `ink-muted` (`#9CA3AF` on dark)
- Trust bar: thin top border, icons + numbers in orange, labels in gray

---

#### Section 2 — What is Adstar GH?

**Layout:** Two-column (text left, visual right). White background.

**Content:**
```
[Eyebrow]     The Platform

[H2]          Not Just a Billboard Booking Site.
              An Advertising Operating System.

[Body]        Adstar GH brings together advertisers, billboard owners,
              digital screens, and AI into one intelligent platform —
              so outdoor advertising in Ghana finally works the way it should.

[3 Feature Pills]
  🔍 Smart Location Search
  🤖 AI Media Verification
  📊 Real-Time Campaign Tracking
```

**Visual:** A clean device mockup (laptop + mobile) showing the Adstar search interface.

---

#### Section 3 — How It Works (Summary)

**Layout:** Centred heading, then 3 horizontal cards below. Light surface background.

**Content:**
```
[H2]    Simple for Advertisers. Powerful for Owners.

[Card 1 — Advertiser]
  Icon: 🔍
  Title: Search & Discover
  Body:  Find the perfect billboard by location, size, city,
         or traffic. Our AI ranks screens by what matters to your campaign.

[Card 2 — Upload & Launch]
  Icon: 🚀
  Title: Upload & Launch
  Body:  Upload your creative. Our AI verifies it instantly.
         Pay securely online. Your campaign goes live.

[Card 3 — Track Performance]
  Icon: 📈
  Title: Track Performance
  Body:  Monitor reach, impressions, and campaign health
         from your dashboard in real time.
```

**CTA below cards:** `See the full process →` (text link in orange)

---

#### Section 4 — Featured Billboards

**Layout:** Heading left, horizontal scroll row of billboard cards on mobile, 3-column grid on desktop.

**Content:**
```
[H2]    Featured Billboard Locations

[Billboard Card × 3–6]
  - Billboard photo
  - Location name (e.g. "Accra — Liberation Road")
  - City badge
  - Screen size (e.g. 12m × 4m)
  - Availability badge (Available / Booked)
  - Price from GHS X/month
  - [View Billboard →] CTA
```

**CTA below grid:** `[Browse All Billboards →]` — large orange button, centred.

---

#### Section 5 — For Advertisers vs For Owners (Split Panel)

**Layout:** Two full-width horizontal panels, stacked vertically. Each panel is half-and-half: coloured left side, content right side.

**Panel A — Advertisers:**
Left: orange background, large illustration/icon of a campaign running
Right (white):
```
[Eyebrow]    For Advertisers
[H3]         Reach Ghana Wherever They Are.
[Body]       Search billboards by city, road, or audience type.
             Upload your creative. Launch in minutes.
[CTA]        Start Advertising →
```

**Panel B — Billboard Owners:**
Left: dark `#111111`, illustration of a billboard with signal lines
Right (surface):
```
[Eyebrow]    For Billboard Owners
[H3]         Turn Your Screens Into Revenue.
[Body]       Register your inventory on Adstar and start receiving
             verified booking requests — or let us fully manage playback.
[CTA]        List Your Billboard →
```

---

#### Section 6 — AI-Powered Platform Callout

**Layout:** Full-width dark section. Centred text. Bold statement.

**Content:**
```
[Eyebrow badge: orange]   Powered by AI

[H2 — large, white]       Our system verifies your creative,
                          predicts your reach, and recommends
                          the right screens. Automatically.

[Supporting text]         No guesswork. No manual approvals. No delays.

[CTA]                     [Learn How It Works →]
```

**Style:** Dark background `#111111`. H2 is white with "the right screens" in orange.

---

#### Section 7 — Social Proof / Stats Bar

**Layout:** Full-width orange background. 4 stats in a row.

```
500+            50+             3 Days          AI-First
Billboards      Cities          Avg. Launch     Platform
Registered      Covered         Time
```

---

#### Section 8 — CTA Banner

**Layout:** Centred. White background.

```
[H2]    Ready to put your brand on Ghana's streets?

[Subtext]   Join hundreds of businesses advertising smarter with Adstar GH.

[CTAs]   [Browse Billboards →]   [Talk to Us]
```

---

### 4.2 How It Works `/how-it-works`

**Goal:** Explain the end-to-end process for both advertisers and owners.

---

#### Section 1 — Page Hero

```
[H1]      How Adstar GH Works
[Subtext] From search to launch — in minutes.
[Toggle]  [For Advertisers]  [For Billboard Owners]
```

Toggle switches the content below between the two flows. Default: Advertisers.

---

#### Section 2 — Advertiser Flow (default tab)

**Layout:** Vertical stepped list. Each step: large step number (orange), title, body, and an optional illustration on the right side (alternating).

```
Step 1 — Search
  Title:  Find the Right Screen
  Body:   Search by city, neighbourhood, road, or screen size. Our
          location-first search always shows you the closest available
          screens first, and expands automatically if local inventory
          is full.

Step 2 — Choose & Book
  Title:  Select Your Billboard
  Body:   View screen details, pricing, dimensions, location on map,
          and availability calendar. Book directly and pay securely
          via Paystack.

Step 3 — Upload Your Creative
  Title:  Upload Your Ad Media
  Body:   Upload your image or video. Our AI verification system
          checks your creative for compliance and brand consistency
          — usually within minutes.

Step 4 — Go Live
  Title:  Your Campaign Launches
  Body:   Once approved, your ad plays on screen. You can track
          impressions, reach, and campaign health from your account.

Step 5 — Renew or Expand
  Title:  Keep the Momentum
  Body:   Renew your campaign, add more screens, or swap creatives —
          all from one place.
```

---

#### Section 3 — Billboard Owner Flow (second tab)

```
Step 1 — Register Your Screen
  Body: Add your billboard's location, size, pricing, and photos.
        We verify the listing.

Step 2 — Choose Your Partnership Model
  Body: Pick how involved you want us to be:
        Listing Only / Booking Management / Full Automation.

Step 3 — Receive Bookings
  Body: Advertisers find and book your screen. You approve campaigns
        or let our system handle it.

Step 4 — Get Paid
  Body: Earnings are tracked in real time. Withdrawals are processed
        through your preferred payment method.
```

---

#### Section 4 — AI Verification Explainer

**Layout:** 4-step horizontal flow diagram (cards with arrows between them). Orange accent.

```
[Layer 1]              [Layer 2]              [Layer 3]              [Layer 4]
Visual Recognition  →  Compliance Check  →  Brand Consistency  →  Final Decision
Identifies products,   Screens for             Matches product,      Auto-approved
logos, text            restricted content      brand, and text       or sent for review
```

---

#### Section 5 — CTA

```
[H2]    Ready to get started?
[CTAs]  [Start Advertising]   [List Your Billboard]
```

---

### 4.3 For Advertisers `/for-advertisers`

**Goal:** Convert businesses into advertisers.

---

#### Section 1 — Hero

```
[H1]      Advertise on Ghana's Best Billboards.
          Smarter, Faster, Measurable.
[Subtext] Reach millions across Accra, Kumasi, Takoradi and beyond.
          Search, book, and launch — all online.
[CTA]     [Browse Billboards →]
```

---

#### Section 2 — Benefits Grid

4 benefit cards:

```
🗺️ Location-First Search
   Find screens nearest to your audience. The platform
   never shows "no results" — it always finds alternatives.

🤖 AI-Verified Campaigns
   Skip the approval queue. Our AI verifies your creative
   and gets your campaign live faster.

📊 Track in Real Time
   Know exactly how your campaign is performing with
   live reach data, impressions, and health reports.

💳 Pay Securely Online
   Book and pay via Paystack. Mobile Money support
   coming soon.
```

---

#### Section 3 — Campaign Types

**Layout:** Horizontal scrollable chips / pills on mobile, wrapped grid on desktop. Each chip expands into a card on click (or just display all as cards).

```
Single Billboard        Multi-Billboard
City Wide               Regional
Nationwide              Rotating Network
```

Each card: name + brief description of when to use it.

---

#### Section 4 — Smart Recommendations Callout

```
[Dark section]
[H2]   The Platform Learns What Works for You.
[Body] Every search, booking, and campaign teaches Adstar GH
       your preferences — your cities, screen sizes, budgets,
       and audience types. Over time, we recommend the right
       screens before you even search.
```

---

#### Section 5 — Featured Billboards (same as homepage grid)

---

#### Section 6 — CTA

```
[H2]   Start your campaign today.
[CTA]  [Browse Billboards →]
```

---

### 4.4 For Billboard Owners `/for-owners`

**Goal:** Recruit billboard owners and explain partnership models.

---

#### Section 1 — Hero

```
[H1]      Your Billboard. Our Network.
          More Revenue.
[Subtext] Join Ghana's fastest-growing outdoor advertising platform
          and start monetising your screens.
[CTA]     [List Your Billboard →]
```

---

#### Section 2 — Partnership Models

**Layout:** 3 cards side-by-side (or stacked on mobile), with clear differentiation.

```
[Card 1 — Listing Only]
  Badge: Starter
  Title: List & Wait
  Body:  We publish your billboard on Adstar. Advertisers
         discover and contact you directly.
  Feature list:
  ✓ Free to list
  ✓ Public-facing profile page
  ✓ QR code for your billboard
  [Get Started]

[Card 2 — Booking Partnership]      ← Recommended badge (orange)
  Badge: Most Popular
  Title: We Manage Bookings
  Body:  Adstar handles booking requests, payments, and
         campaign scheduling. You approve campaigns.
  Feature list:
  ✓ All Listing features
  ✓ Online booking management
  ✓ Automatic payment processing
  ✓ Revenue dashboard
  [Get Started]

[Card 3 — Full Automation]
  Badge: Enterprise
  Title: Full Adstar Control
  Body:  We control your screen's playback entirely.
         Campaigns are matched, scheduled, and played
         automatically.
  Feature list:
  ✓ All Partnership features
  ✓ Automatic playlist scheduling
  ✓ Device monitoring & health alerts
  ✓ Proof-of-play reports
  [Contact Us]
```

---

#### Section 3 — How Owner Registration Works

Vertical 4-step flow (same design language as How It Works page):

```
1. Register Your Screen   — Add location, size, photos, pricing
2. Verification           — Adstar verifies installation via GPS
3. Choose Model           — Pick your partnership level
4. Start Earning          — Receive bookings and track your revenue
```

---

#### Section 4 — Revenue Engine Explainer

```
[H3]   Full Transparency on Earnings.
[Body] Track every booking, commission, and withdrawal from
       your owner portal. Adstar takes a commission per booking;
       the rest goes to you.
[Visual] Simple earnings breakdown diagram: Booking Revenue → Adstar Fee → Owner Payout
```

---

#### Section 5 — GPS Verification Callout

```
Every screen is GPS-verified. Our platform confirms the location
of every registered billboard — protecting both owners and advertisers
from fraudulent listings.
```

---

#### Section 6 — CTA

```
[H2]   Ready to monetise your screens?
[CTA]  [List Your Billboard →]   [Talk to Our Team]
```

---

### 4.5 Browse Billboards `/billboards`

**Goal:** Let visitors explore and filter billboard inventory.

---

#### Layout

Two-column: **Filter sidebar (left)** + **Billboard grid (right)** on desktop.  
On mobile: Filter bar collapses into a "Filters" slide-up drawer triggered by a button.

---

#### Filter Sidebar

```
Search
  [Location search input — city, road, or name]

City / Region
  [Checkbox list: Accra, Kumasi, Takoradi, Tamale, Cape Coast, Other…]

Screen Size
  [Small (< 6m), Medium (6–12m), Large (> 12m)]

Availability
  [Available Now toggle]

Price Range
  [Slider: GHS 500 – GHS 50,000 /month]

Screen Type
  [Static, Digital, LED]

[Apply Filters]   [Clear All]
```

---

#### Billboard Grid

- **Card layout:** 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- **Default sort:** Proximity / Featured first
- **Results count:** "Showing 24 of 138 screens"

**Billboard Card:**
```
[Photo — 16:9 aspect ratio]
[City badge — orange pill]
[Title: Road / Location Name]
[Size: 12m × 4m · Static]
[Availability: ● Available Now  or  ○ Available from Jan 2026]
[Price: From GHS 2,500/month]
[CTA: View Details →]
```

---

#### Empty State

If no results match filters:
```
[Icon: map pin]
We found no exact matches — but here are nearby screens
that could work for your campaign.
[Show alternative screens]
```

Never show a dead end.

---

#### Pagination

Simple numbered pagination at the bottom. Also show "Load more" option.

---

### 4.6 Billboard Detail `/billboards/[id]`

**Goal:** Give full information about a specific billboard and convert to booking.

---

#### Layout

Two-column on desktop: **Main content (left 2/3)** + **Booking panel (right 1/3, sticky)**.

---

#### Left Column

**Photo Gallery**
- Primary photo full-width
- Thumbnail strip below (3–5 images)

**Location Block**
```
[H1]   Liberation Road, Accra
[Subtext]  Opposite Kotoka International Airport · Accra, Greater Accra
[Map embed — Iframe or static map image showing billboard position]
```

**Details Table**
```
Screen ID        GH-ACC-0001
Screen Type      Digital LED
Dimensions       12m × 4m
Facing           Northbound traffic
Visibility       ~300m line of sight
Owner            Verified Owner
GPS Verified     ✓ Yes
```

**Availability Calendar**
- Monthly calendar view showing booked vs available dates
- Colour coded: orange = booked, white = available

**About This Location**
- Short paragraph about the road/area
- Nearby landmarks, traffic density note

---

#### Right Column (Sticky Booking Panel)

```
[Price]      From GHS 3,500 / month

[Duration selector]
  ○ 1 Month   ○ 3 Months   ○ 6 Months   ○ Custom

[Start date picker]

[Total estimate]   GHS 3,500 (1 month)

[Primary CTA — large orange]   Request This Billboard

[Secondary link]   Have questions? Contact us

[Trust signals]
  🔒 Secure payment via Paystack
  ✓  AI-verified campaigns
  📋 Booking confirmed within 24 hours
```

---

#### QR Code Section (below main content)

```
[H3]   Book or Share This Billboard
[QR Code image]
[Caption]  Scan to view GH-ACC-0001 on your mobile, share with your
           team, or save for your records.
```

---

### 4.7 About Page `/about`

**Goal:** Build trust and explain Adstar GH's mission.

---

#### Sections:

**Hero**
```
[H1]   We're Building the Operating System
       for Outdoor Advertising in Ghana.
[Subtext]   Adstar GH was created to bring transparency, intelligence,
            and efficiency to an industry that still runs on phone calls
            and handshakes.
```

**Mission Statement**
> Our mission is to transform traditional billboard advertising into a fully digital, intelligent, self-optimising ecosystem — for Ghana and eventually all of Africa.

**The Problem We're Solving**

3-column cards:
```
No Transparency          Manual Processes         Wasted Ad Spend
Advertisers don't know   Bookings, approvals,     Campaigns run without
what they're getting     and payments happen       data. Nobody knows
before they pay.         offline and slowly.       what's working.
```

**Our Vision**

```
[Quote-style block]
"An advertiser should be able to say: I want to advertise
 my product in Accra — and Adstar automatically finds screens,
 verifies creatives, predicts reach, and runs the campaign."
```

**Company Values** — 4 value cards with icons

**Team / Founding Story** — brief narrative section (placeholder content can be populated later)

**CTA**
```
[H2]   Join the Future of Outdoor Advertising.
[CTAs] [Browse Billboards]   [Contact Us]
```

---

### 4.8 Contact Page `/contact`

**Goal:** Let visitors reach the Adstar GH team.

---

#### Layout: Two columns

**Left — Contact Info**
```
[H2]   Get in Touch

[Email]      hello@adstargh.com
[Phone]      +233 XX XXX XXXX
[Location]   Accra, Ghana

[H3]   Business Hours
       Monday – Friday, 8am – 5pm GMT
```

**Right — Contact Form**
```
Fields:
  Full Name *
  Email Address *
  Phone Number
  I am a:  [Advertiser ▼]   (dropdown: Advertiser / Billboard Owner / Media Buyer / Other)
  Subject *
  Message *

[Send Message →]  — orange button
```

**Validation:** All required fields. Email format check. Success state: green confirmation message inline.

---

### 4.9 Pricing Page `/pricing`

**Goal:** Explain costs transparently (for advertisers and owners).

---

#### Sections:

**Page Hero**
```
[H1]   Simple, Transparent Pricing.
[Subtext]  Billboard costs vary by location, size, and duration.
           Browse live pricing on each billboard listing.
```

**How Pricing Works**

```
For Advertisers:
- You pay the billboard rate set by the owner.
- Adstar processes payment securely via Paystack.
- No hidden fees. Price shown at checkout is final.

For Billboard Owners:
- Free to list your screen.
- Adstar takes a commission on each confirmed booking.
- You receive the remainder automatically.
```

**Campaign Cost Estimator (Interactive)**

```
[Dropdown: City]
[Dropdown: Screen Size]
[Duration slider]
→ Estimated monthly cost range displayed live (using hardcoded ranges by tier)
```

This is a simple frontend-only estimator using static data (no API needed).

**FAQ Module** — 5–6 pricing-specific questions in an accordion:
- How do I pay?
- Can I get a refund if my campaign is rejected?
- Are there monthly contracts?
- How is the commission calculated for owners?

---

### 4.10 FAQ Page `/faq`

**Layout:** Page hero + accordion sections grouped by topic.

**Topic Groups:**
- For Advertisers (8–10 questions)
- For Billboard Owners (6–8 questions)
- Payments & Billing (5–6 questions)
- AI & Verification (4–5 questions)
- Technical / Device (3–4 questions)

**Accordion behaviour:** Click to expand. One open at a time (or all can be open — choose one pattern and stick to it). Chevron rotates on open.

---

### 4.11 Blog `/blog` and `/blog/[slug]`

#### `/blog`

**Layout:** Hero section with latest featured post (large card, full width). Below: 3-column grid of post cards.

**Post Card:**
```
[Cover image]
[Category badge]
[Title]
[Excerpt — 2 lines]
[Date · Author]
[Read More →]
```

Pagination at bottom.

#### `/blog/[slug]`

**Layout:** Single column, max-width `760px`, centred.

```
[Category badge]
[H1: Post title]
[Date · Author · Read time]
[Cover image — full width]
[Article body — prose styles]
[Share buttons: Twitter/X, LinkedIn, WhatsApp]
[Related posts — 2 card row]
```

---

## 5. Reusable Components Checklist

These components are used across multiple pages. Build them once and import everywhere.

| Component | File Path | Used On |
|---|---|---|
| `<Navbar />` | `components/layout/Navbar.tsx` | All pages |
| `<Footer />` | `components/layout/Footer.tsx` | All pages |
| `<BillboardCard />` | `components/billboards/BillboardCard.tsx` | Home, Advertisers, Browse |
| `<SectionHeading />` | `components/ui/SectionHeading.tsx` | All pages |
| `<Badge />` | `components/ui/Badge.tsx` | All pages |
| `<Button />` | `components/ui/Button.tsx` | All pages |
| `<StepFlow />` | `components/ui/StepFlow.tsx` | How It Works, For Owners |
| `<FAQAccordion />` | `components/ui/FAQAccordion.tsx` | FAQ, Pricing |
| `<ContactForm />` | `components/contact/ContactForm.tsx` | Contact |
| `<StatBar />` | `components/ui/StatBar.tsx` | Home |
| `<MapPin />` | `components/ui/MapPin.tsx` | Billboard Detail |
| `<AvailabilityCalendar />` | `components/billboards/AvailabilityCalendar.tsx` | Billboard Detail |
| `<BookingPanel />` | `components/billboards/BookingPanel.tsx` | Billboard Detail |
| `<FilterSidebar />` | `components/billboards/FilterSidebar.tsx` | Browse Billboards |
| `<BlogCard />` | `components/blog/BlogCard.tsx` | Blog |

---

## 6. SEO & Metadata

Each page should export a `metadata` object using Next.js 14's App Router metadata API.

**Pattern for every page:**
```typescript
export const metadata: Metadata = {
  title: 'Browse Billboards in Ghana | Adstar GH',
  description: 'Find and book premium billboard advertising locations across Accra, Kumasi, and all of Ghana. Powered by AI.',
  openGraph: {
    title: 'Browse Billboards | Adstar GH',
    description: '...',
    images: ['/og/billboards.jpg'],
    url: 'https://adstargh.com/billboards',
  },
  twitter: {
    card: 'summary_large_image',
  }
};
```

**Page-level titles:**

| Page | Title |
|---|---|
| Home | Ghana's #1 Billboard Advertising Platform · Adstar GH |
| Browse | Browse Billboards in Ghana · Adstar GH |
| Billboard Detail | [Billboard Name], [City] · Adstar GH |
| For Advertisers | Advertise on Ghanaian Billboards · Adstar GH |
| For Owners | List Your Billboard · Adstar GH |
| How It Works | How It Works · Adstar GH |
| About | About Us · Adstar GH |
| Contact | Contact · Adstar GH |
| Pricing | Pricing · Adstar GH |
| FAQ | FAQs · Adstar GH |
| Blog | Blog · Adstar GH |

---

## 7. Placeholder Content Notes

Until real data is available, use the following placeholder strategies:

- **Billboard photos:** Use stock images of outdoor billboards on African roads (sourced from Unsplash or Pexels — free for commercial use). Always include an `alt` attribute.
- **Billboard listings:** Hard-code 6–12 sample billboard objects in a `data/billboards.ts` file to power the browse and detail pages.
- **Blog posts:** Hard-code 3–4 sample posts in a `data/blog.ts` file.
- **Map:** Use a static map image for the billboard detail page initially. Replace with Google Maps embed or Mapbox when API keys are available.
- **Stats:** Use placeholder numbers (500+ Screens, 50+ Cities, etc.) until real data is available.

---

## 8. Animations & Interactions

Keep animation purposeful and performant. Use CSS transitions or Framer Motion (lightweight usage only).

| Element | Animation |
|---|---|
| Navbar | Fade-in + slide-down on page load |
| Hero headline | Words fade up with stagger, 0.1s delay each word |
| Billboard map dots | Stagger pulse-in on hero load |
| Section cards | Fade-up on scroll (Intersection Observer) |
| Filter sidebar | Slide-in from left on mobile |
| Accordion | Smooth height expand (CSS `max-height` transition) |
| Booking panel | Sticky, no animation needed |
| Page transitions | Subtle fade between routes (Next.js `<AnimatePresence>`) |

Respect `prefers-reduced-motion`. Wrap all motion in:
```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

---

## 9. Responsive Breakpoints Summary

| Screen | Columns | Key Changes |
|---|---|---|
| Mobile (< 640px) | 1 | Hamburger nav, stacked cards, filter drawer |
| Tablet (640–1024px) | 2 | Side-by-side cards, simplified sidebar |
| Desktop (> 1024px) | 2–3 | Full nav, sidebar visible, 3-col grids |

---

## 10. File Structure

```
/app
  /page.tsx                    → Home
  /how-it-works/page.tsx
  /for-advertisers/page.tsx
  /for-owners/page.tsx
  /billboards/page.tsx
  /billboards/[id]/page.tsx
  /about/page.tsx
  /contact/page.tsx
  /pricing/page.tsx
  /faq/page.tsx
  /blog/page.tsx
  /blog/[slug]/page.tsx
  /layout.tsx                  → Root layout (Navbar + Footer)

/components
  /layout
    Navbar.tsx
    Footer.tsx
  /ui
    Button.tsx
    Badge.tsx
    SectionHeading.tsx
    StepFlow.tsx
    FAQAccordion.tsx
    StatBar.tsx
  /billboards
    BillboardCard.tsx
    FilterSidebar.tsx
    BookingPanel.tsx
    AvailabilityCalendar.tsx
  /blog
    BlogCard.tsx
  /contact
    ContactForm.tsx

/data
  billboards.ts                → Mock billboard data
  blog.ts                      → Mock blog posts
  faqs.ts                      → FAQ content

/public
  /images
  /og                          → Open Graph images

/styles
  globals.css                  → Tailwind base + custom tokens
```

---

*End of Adstar GH Frontend Documentation v1.0*
