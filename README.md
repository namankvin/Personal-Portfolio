# Naman Kumar — Personal Portfolio

## Project Overview

This project is a responsive personal portfolio created using only HTML5 and CSS3. It presents my background, interests, skills, projects, achievements, resume, and contact details in a single-page layout.

## Design Rationale

The website uses peach, light blue, mint, slate blue, and white to create a clean and friendly appearance. The homepage is kept minimal with my name, a short introduction, social links, and a profile photograph. Other sections use alternating text-and-image layouts, moving skill tags, project cards, and clearly separated experience and contact information.

## Layout and Responsiveness

Flexbox is used for the navigation bar, homepage, About section, buttons, and smaller content groups. CSS Grid is used for projects, experience, contact details, and image arrangements because these areas require row-and-column alignment. CSS custom properties in `:root` keep the colour scheme consistent.

The website includes responsive breakpoints at `768px` for tablets and `480px` for mobile devices. On smaller screens, multi-column layouts stack vertically and the navigation changes into a CSS-only dropdown menu.

## Known Limitations

- The contact form is currently visual and does not submit data because no backend has been added.
- The CSS-only mobile menu does not close automatically after a navigation link is selected.
- The marquee speed may appear slightly different across screen sizes.

## AI Assistance Disclosure

Generative AI was used only as a learning and debugging aid. It helped me understand CSS keyframe animations, media queries, the purpose of different semantic HTML tags, image sizing with CSS, and the method for creating a dropdown navigation menu for mobile and tablet screens. The final layout, content, styling decisions, and code changes were reviewed and adapted by me.