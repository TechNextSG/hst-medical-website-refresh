# HST Medical website redesign v4: install guide

**For:** McGallen & Bolden · **From:** TechNext · **Date:** 13 October 2026, updated 22 December 2026

v4 is the v3 "Carton" design refined after review, offered as an **alternative** to the v2.2 refresh. Install one version only. Like v2.2, it is two
GeneratePress settings files, one CSS file and the graphics. Together they restyle every page of hstmedical.com
within its classic GeneratePress setup. About 20 minutes to install.

**The look:** a clean Japanese medicine carton. White pages, one solid HST-magenta band, facts in ruled panels,
square corners and Figtree headings.
* The homepage opens on a slim banner with the wave, then a short write-up, Our brands, our story, the awards,
  where to buy and Health Notes, in one calm column (since 22 December 2026, see "Content edits").
* The awards become a row of three, and the Google rating sits beside "Follow @hstmedical".
* Every following homepage section becomes a ruled two-column spread.
* The best sellers become one sideways-scrolling shelf, not 85 cards down the page.
* The store's category sidebar becomes a single bar across the top.
* Blog posts, and pages without a banner, open on a grey title panel.

**Every word stays in WordPress:** the CSS only places and styles what the editors already wrote. It adds no
text, scripts, templates or plugins.

**New in v4:**
* Lighter type and lines: Figtree headings and hairline rules.
* A calmer header. The logo sits on one balanced row with the menu, and "Online store" is a compact button with a bag icon.
* Jamie (the AI chat) floats in the bottom-right corner of every page. "AI Chat" leaves the desktop menu row but stays in the phone menu.
* Tighter spacing throughout.
* Bigger product images with no borders, and products tagged "Popular!" first in every list.
* Wide page banners (1640 × 624, the Facebook-cover shape) for the main pages, the blog and the store categories,
  all with the same magenta frame as the Online store banner and all at the full page width. The banner carries the
  page name, so the grey title band is hidden on pages with a banner (the title stays in the page for search engines
  and screen readers). Blog posts keep their title.
* The store's search and categories form one row above the products on desktop: the search box with a black button,
  then the categories as chips, lined up with the product grid. This works with WP EasyCart 6.0.9's filter panel (what
  hstmedical.com runs) and with the older sidebar. On phones the Filters button and the sort menu share one row;
  EasyCart's own Filters drawer opens as before.
* On the Online store and category pages the products come first; the page's own text (intro, reviews, Telegram
  line, offer and browser notes) follows the product list. Nothing in the page content needs to move.
* No Quick view button floating over the product cards.
* A clean search box with a joined button, and the categories as flat chips.

All v4 changes are in the last section of the CSS ("14. v4 refinements"), so they are easy to find and adjust.

## Files

| File | What it is |
|---|---|
| `hst-gp-1-global-colors.json` | GeneratePress colour palette (import) |
| `hst-gp-2-typography.json` | GeneratePress type scale (import) |
| `hst-refresh.min.css` | The CSS to paste into Additional CSS. `hst-refresh.css` is the same CSS in readable form, for future edits. |
| `graphics/` | Five health-goal panels, the offer banner (JPG and WebP) and a trimmed logo |
| `graphics/banners/` | 12 wide page banners (JPG and WebP) |

**Not changed:** templates, plugins, hosting, EasyCart settings, the Jamie chatbot (DocuChat), the UnoDock bar,
product data, page content, and every GeneratePress setting other than the colour palette and the type scale.

## Before you start

* **Back up first, and keep the backup.**
  * Appearance › GeneratePress › Import / Export › Export (type: All).
  * Copy the current Additional CSS into a text file.
  * Note the current logo and the images on the Home and Online store pages.
  * Each import takes effect immediately and has no undo button. Re-importing this backup is the undo.
* **Do steps 2 to 7 in one sitting** (or in maintenance mode, or on a staging copy first).
* **Mobile menu breakpoint:** the header styles assume the live setting of 800 px (GP Premium › Menu Plus).

## Install

1. **Back up** as above.
2. **Import the colour palette.** Appearance › GeneratePress › Import / Export › Import:
   `hst-gp-1-global-colors.json`. This replaces only the Global Colors list:
   * the 7 existing colour names get new values;
   * 4 colours are added: Accent 2, Accent deep, Accent tint, Slate.
3. **Import the type scale.** Same screen: `hst-gp-2-typography.json`. This replaces only the Typography list.
4. **Heading font, served from hstmedical.com.**
   1. Appearance › GeneratePress: activate the **Font Library** module.
   2. Open Appearance › Font Library and click **Allow access to Google Fonts**.
   3. Click **Install Google Fonts**, pick **Figtree** with the weights **500, 600 and 700**, then
      **Install Selected**.
   4. Open the installed font, set **Font Display** to **swap** and save.

   If you skip this step, headings use the device's own font and nothing breaks.
5. **Add the CSS.** Customize › Additional CSS: replace the contents with `hst-refresh.min.css`.
   * WordPress's old built-in checker reports "errors" for current CSS such as `:is()` and `:has()`. These are
     false alarms.
   * Tick **"Update anyway, even though it might break your site?"** and Publish.
6. **Graphics** (Media › Add New, WebP preferred), from `graphics/`:
   * **Home page, "Shop by health goals":** replace `hst_newpanels2.001` with `panel-pain-relief` and
     `hst_newpanels2.002` with `panel-cold-cough-flu`, at Full size. Keep their links.
     * Three more panels are ready for later: `panel-beauty-youth`, `panel-kids-vitamins` and `panel-wellness`.
   * **Home and Online store pages:** replace the `Brown-and-White-Simple-Fashion-Sale-Banner-2` image with
     `promo-20-off`, linked to /store/.
     * Alt text: "Storewide: S$20 off when you buy S$80 and above of HST Medical products. Terms and conditions
       apply."
     * Swap or remove the banner whenever the offer changes or ends.
   * **Page banners** (`graphics/banners/`): set each as the page's **Featured image** (Pages › the page › Featured
     image). Upload the WebP.

     | Banner | Pages |
     |---|---|
     | `banner-pain-relief` | Pain Relief; store categories Pain relief, Rheuma-Salve®, Heritage® External Pain Relief |
     | `banner-cold-cough-flu` | Cold, Cough & Flu; store category Cough, Cold & Flu |
     | `banner-look-good-feel-young` | Look good, feel young; store category Beauty supplements |
     | `banner-halal` | Store category Halal |
     | `banner-store` | Online store, Cart, Account, Where to buy, Promotions, and every other store category |
     | `banner-about` | About |
     | `banner-contact` | Contact, Reseller |
     | `banner-shipping` | Shipping |
     | `banner-joinhst` | Jobs |
     | `banner-chat` | AI Chat |
     | `banner-info` | Medical disclaimer, Privacy policy, Resources |
     | `banner-blog` | The blog (see below) |

     The store category pages (for example /store/pain-relief/) are ordinary WordPress pages, so their banner is set
     the same way.

     The banners sit under the title, inside the page (Customize › Layout › Blog › Featured Images › Pages:
     location **Below title**, as hstmedical.com is set today).

     **The blog's banner:** the blog list has no featured image of its own, so it comes from a GP Premium element.
     Upload `banner-blog.webp` to the Media Library and copy its file URL. Then Appearance › Elements › Add New ›
     **Hook**:
     * Hook: `generate_before_main_content`, Priority: `5`.
     * Display Rules › Location: **Blog**.
     * Content (replace the address with the copied file URL):

       ```html
       <div class="hst-page-banner"><img src="https://hstmedical.com/wp-content/uploads/…/banner-blog.webp" width="1640" height="420" alt="Health Notes: free articles from HST Medical"></div>
       ```
   * Optional: Customize › Site Identity › Logo → `hst-logo-trimmed.png`.
7. **Clear the cache:** purge Fast Velocity Minify.
8. **Check** these pages on a phone and on desktop:
   * Home, Pain Relief, Cold Cough & Flu, Online store, a product with options, the cart and checkout, Blog and a
     post.
   * The sticky menu after scrolling.
   * The phone menu open.
   * The phone bar with the Jamie bubble above it.
   * The cart: the cart icon in the menu (beside the Menu button on phones), add a product, change the quantity,
     remove it, and the empty cart.

## Content edits (22 December 2026)

After the review with HST on 22 December 2026. The CSS for these changes is in the same `hst-refresh.css`
(section 15). The steps below are WordPress edits only: menus, widgets, page text and images. No scripts, templates
or plugins. The paste-ready text is in the `content/` folder.

1. **Banners:** the page banners in `graphics/banners/` are new: slim (1640 x 420), no magenta frame, the wave kept.
   Re-upload each one over its old Featured image, as in Install step 6. The Home page gets `banner-home.webp`
   (1640 x 520) as its Featured image. These banners use HST's own page photos for now; Hui Peng's approved
   lifestyle photos replace them when they arrive.
2. **Main menu** (Appearance › Menus › topmenu): keep five items, in this order:
   Pain Relief · Cold, Cough & Flu · Online store · Health Notes (the Blog page, renamed in the menu) · About HST.
   Remove AI Chat (Jamie floats in the corner of every page), Where to buy? and Contact (both move to the footer).
3. **Header search** (Appearance › Widgets › **Header**): add the **Search** widget, no title. It sits between the
   menu and the cart.
4. **Footer** (Appearance › Widgets):
   * Footer 1: a **Custom HTML** widget titled "About HST Medical" with `content/footer-about.html`, then the
     existing Simple Social Icons widget (title left empty).
   * Footer 2: a **Navigation Menu** widget titled "Quick links", with a new menu: Online store, Where to buy,
     Promotions, Trade and resellers (the Reseller page), Jobs, Contact us.
   * Footer 3: the existing footer menu, retitled "Information": Shipping terms, Privacy & terms (the Privacy
     policy page, which carries the terms), Medical disclaimer, Useful health resources, AI chat. Keep the FDA
     disclaimer widget under it.
   * Remove the "FREE blog articles" widget (Health Notes now has its own cards on the Home page).
5. **Home page:** title `HST Medical Singapore` (hidden on the page, kept for search engines). Content: paste
   `content/home.html` in the Text tab, keeping the three award images where the note says. Order: short write-up,
   Our brands, Shop by range (one still row of seven ranges, then "All products"), the story, Award-winning, Where
   to buy, Health Notes. The long Bestsellers list and the "Shop by health goals" panels leave the Home page: the
   products stay one click away through the brands and the ranges, and every product is in the Online store. First upload the four
   brand images from `graphics/brands/` and put their Media Library folder in place of `UPLOADS`.
6. **About page:** title `About HST Medical`. Content: paste `content/about.html` (the Kowa block and the figures
   are gone; the four brands show as still, clickable images).
7. **Online store page:** paste `content/store-shop-by-range.html` at the very top, above the store shortcode.
8. **Copyright line** (Customize › Layout › Footer): `©HST Medical Pte Ltd. All rights reserved.`
9. **Asked of the site's administrator:**
   * WP EasyCart › Settings › Product List: default sort **Title A-Z**, so each series sits together
     (Balm 50g, Balm 6 jars, Balm travel…).
   * Search results show products first, then Health Notes. The CSS does this; nothing to set.
   * DocuChat (the chat bubble): HST prefers it shown as an AI bot, not as a person. Please change the bubble's
     avatar to a chat or bot icon and its name to an AI label (for example "Ask HST, our AI chatbot"), so visitors
     can see it is AI. The mockup shows this as an "Ask our AI bot" button.

## Popular products first

Products whose WP EasyCart label is "Popular!" (the red label) are shown first in every product list while the default
sort ("Most Viewed") is chosen. To change which products lead, change their label in EasyCart. The other sort choices
keep EasyCart's own order.

## The floating chat (Jamie)

The live site already loads HST's DocuChat chatbot ("Jamie") on every page. v4 only places its bubble in the bottom-right
corner (above the phone bar on phones) and frames it. Nothing in DocuChat is changed. If the bubble ever disappears,
check that the DocuChat script is still enabled and that "Visible URLs" in DocuChat is empty (meaning all pages).

## The homepage's Ask Jamie paragraphs

The two Ask Jamie paragraphs at the top of the Home page content (the avatar link and the text link) are hidden on the
homepage, because Jamie now floats in the corner of every page. They stay in the editor and come back if the v4 CSS is removed.

## To roll back

Re-import the backup, paste the old Additional CSS back, restore the Home and Online store images
(Page › Revisions) and the logo, then purge Fast Velocity Minify.

## Notes

* **The homepage layout depends on blocks the editors already have:**

  | Hero element | Where it comes from |
  |---|---|
  | Title | The page title |
  | Kowa line | The first H2 in the content |
    | Collage | The Featured image |

  * Every H4 without an image starts a two-column spread: the heading on the left, the next paragraph,
    awards, panels or video on the right.
  * The **last** H4 on the page becomes the closing magenta band.
  * Remove or reorder blocks and the layout still holds; each block just takes the next free place.
* **Colours:** all from Customize › Colors (Global Colors). Accent #d4006a is the magenta band and buttons. It is
  close to the logo's #DB026D and passes contrast on white.
* **Square corners everywhere**, by design: every `border-radius` in the CSS is 0, including the buttons, inputs
  and the plugin controls the CSS restyles.
* **Browser support:** some layout rules use `:has()` (Chrome and Edge 105+, Safari 15.4+, Firefox 121+). In older
  browsers the pages still work, with simpler layouts.
* **The cart** is left as WP EasyCart draws it, the same as hstmedical.com today: the three-step line, magenta product
  names, coupon and gift card, and the white totals box with Checkout and the express buttons. The CSS changes only the
  menu's cart icon: it now stays in the menu when the cart is empty (the count badge shows once something is added),
  and on phones it sits beside the Menu button.
* **After an EasyCart or GeneratePress update,** check the store, a product with options, the cart and the
  checkout. Tested with GeneratePress 3.6.1, GP Premium 2.5.6 and WP EasyCart 6.0.3 and 6.0.9.
