# Project Instructions

This is a beginner-level car website created with Next.js, React, JavaScript, and JSX.

## Coding style

- Keep the code simple and easy for a beginner to understand.
- Use JavaScript and JSX, not TypeScript.
- Use React functional components.
- Use simple variable and function names.
- Do not use advanced React patterns.
- Do not install additional packages.
- Add only a few useful comments.
- Do not remove working features without a good reason.

## Project structure

- Use `app/page.jsx` as the parent component.
- Use `app/globals.css` for the design.
- Put child components inside the `components` folder.
- Use these child components:
  - `Header.jsx`
  - `About.jsx`
  - `Search.jsx`
  - `CarList.jsx`
  - `Footer.jsx`

## Parent and children

- Keep the cars array inside `app/page.jsx`.
- Keep the search state inside `app/page.jsx`.
- Pass information from the parent to children using props.
- Pass `search` and `setSearch` to `Search.jsx`.
- Pass filtered cars to `CarList.jsx`.
- Use `.filter()` to search for cars.
- Use `.map()` to display cars.

## State requirements

- Use `useState` for visible and useful interactions.
- Add search state inside the parent component.
- Add simple show-and-hide state inside `About.jsx`.
- Any file using `useState` must contain `"use client";`.
- Do not add unnecessary state.

## Website requirements

- Add a header with navigation links.
- Add an About section.
- Include at least 10 Mercedes cars.
- Include at least 10 BMW cars.
- Include at least 10 Audi cars.
- Allow searching by company or model.
- Make each car easy to read in a simple card.
- Add a footer with Facebook, Instagram, Google, and Wikipedia links.
- External links should open in a new tab.

## Design requirements

- Keep the design simple and appropriate for a beginner project.
- Use basic colors, spacing, borders, and buttons.
- Make the website readable on desktop and mobile.
- Do not use complicated animations or design libraries.

## Verification

After making changes:

- Run `npm run build`.
- Fix any errors.
- Check that search works.
- Check that all 30 cars appear.
- Explain every changed file in simple English.
- Explain state, props, `.filter()`, and `.map()`.