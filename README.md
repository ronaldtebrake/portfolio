# Ronald te Brake's Blog / Portfolio / Playground.

Hi there :wave:

Lovely to see you're checking out my repo, I couldn't have done it without the following:

# Using

* [Astro](https://astro.build/)
* [Tailwind](https://tailwindcss.com/)

## Local development

Use Node.js 22.23.4 or newer. Run `npm ci` to install the versions in `package-lock.json`, then `npm run dev` to start Astro. To check a production build, run `npm run build` followed by `npm run preview`.

The npm overrides in `package.json` keep the CSS parsers and Workbox's file matcher on patched versions. Recheck them when updating Tailwind Typography, SVGO or Workbox.

## Credits because it's build with code or inspiration from:

### Components:
* https://tailwindui.com/
* https://shuffle.dev
* https://www.bestastrothemes.com/theme/m6v3l9-astro-theme-stone/
* https://uxwing.com/

### Progressive web app:
* https://github.com/tatethurston/astrojs-service-worker#readme

### Open Graph images:
* https://aidankinzett.com/blog/astro-open-graph-image/

### Analytics:
* [Simple Analytics](https://www.simpleanalytics.com/?referral=wubuq)

### Newsletter:
* [Kit](https://kit.com/)

### Generated blog images
* Using Vectr, Bungee as a font, #F7F7F7 as a background color, #000000 as a text color


# TODO:
- [ ] Content
- [ ] Small about me teaser under content
- [ ] Lighthouse check PR GitHub automation
- [ ] Mastodon / Twitter automation?
- [ ] Add read list by using https://www.goodreads.com

## Later
- [ ] Table of Contents? - https://medium.com/@rezahedi/how-to-build-table-of-contents-in-astro-and-sectionize-the-markdown-content-78bee84e6a7f
- [ ] Related posts
- [ ] Create a prevous + next blog post underneath a post and use transition:animate="slide" to slide left or right
- [ ] Reading time 
- [ ] Dark theme (see Nav.astro dark / light commented out)
- [ ] https://codepen.io/ronaldtebrake/pen/XWGbQWL (when we have some categories / content)
- [ ] Filters on category? and add a new section on the home page linking to filters
- [ ] Pagination -> https://rimdev.io/creating-a-pagination-component-with-astro/


### FAQ
1. How to add a new category?
2. Make sure you add it to the `tailwind.config.cjs`
```
categoryColor: {
    'drupal': '#0077C0',
    'product': 'yellow',
    'process': 'red',
},
```
AND
```
addComponents({
    ".process": {
        textDecoration: theme("categoryColor.process"),
        "&::before": {
            backgroundColor: theme("categoryColor.process"),
        },
    },
    ".drupal": {
        textDecoration: theme("categoryColor.drupal"),
        "&::before": {
            backgroundColor: theme("categoryColor.drupal"),
        },
    },
    ".product": {
        textDecoration: theme("categoryColor.product"),
        "&::before": {
            backgroundColor: theme("categoryColor.product"),
        },
    },
})
```
3. Add it to `config.ts` as allowed enum option. `category: z.enum(['product', 'drupal', 'process']),`

This should ensure this category is chosen as class name for the links and it's CSS.