# Naman Kumar — React Portfolio

## Project Overview

This project is a responsive multi-page personal portfolio developed using React, JavaScript, JSX, CSS, Vite and React Router. It presents my background, interests, skills, projects, achievements, resume and contact information.

The portfolio was adapted from my previous HTML and CSS portfolio and converted into reusable React components.

## Setup and Running

1. Open the project folder in the terminal.

2. Install the required dependencies:

   npm install

3. Start the development server:

   npm run dev

4. Open the localhost URL displayed by Vite in the browser.

5. To create a production build:

   npm run build

## Project Structure

The project is divided into reusable components, pages and data files.

- `src/components` contains reusable components such as Navbar, Footer, ProjectCard, ProjectLinks and ContactForm.
- `src/pages` contains the routed pages such as Home, About, Skills, Projects, Experience, Contact, ProjectDetails and NotFound.
- `src/data/projects.js` stores the project data used to dynamically generate project cards.
- `App.jsx` contains the application's routes and top-level theme state.
- `main.jsx` connects the React application to the root element in index.html.

## Component Tree

App
- Navbar
- Routes
  - Home
  - About
  - Skills
  - Projects
    - ProjectCard
      - ProjectLinks
  - ProjectDetails
  - Experience
  - Contact
    - ContactForm
  - NotFound
- Footer

## React Router

React Router is used to provide navigation without performing full-page browser reloads.

The application contains the following routes:

- `/Home` - Home page
- `/about` - About page
- `/skills` - Skills page
- `/projects` - Projects page
- `/projects/:projectId` - Dynamic project details page
- `/experience` - Experience and Achievements page
- `/contact` - Contact page
- `*` - 404 Not Found page

The dynamic project route uses `useParams` to retrieve the project ID from the URL and display the corresponding project.

## Components and Props

Project information is stored as an array of JavaScript objects in `src/data/projects.js`.

The Projects page uses the `map()` method to iterate through the project array and generate a reusable ProjectCard component for every project.

The ProjectCard receives its project information through props rather than containing hardcoded project information.

## Prop Drilling

Project data is passed through multiple component levels.

The data flow is:

App → Projects → ProjectCard → ProjectLinks

App passes the projects array to Projects. Projects passes individual project properties to ProjectCard, and ProjectCard passes link information to the ProjectLinks component.

This demonstrates prop drilling across multiple component levels.

## State Management

The application uses the React `useState` Hook for multiple independent pieces of state.

### Theme State

The current light or dark theme is stored in the App component. The theme and toggle function are passed to Navbar through props.

### Project Details State

Each ProjectCard contains its own `showDetails` state. This allows each project's View Details button to work independently without affecting the other project cards.

### Contact Form State

The ContactForm uses state to store the user's name, email and message. It also contains validation and error state.

The submit button remains disabled until the required fields contain valid information.

## useEffect Hooks

### Home Loading Effect

The Home component uses `useEffect` with an empty dependency array to simulate a brief loading sequence when the component mounts.

A one-second `setTimeout` is used before displaying the Home content.

The effect contains a cleanup function using `clearTimeout`.

### Theme Persistence

The App component uses another `useEffect` that runs whenever the theme state changes.

The selected theme is stored in `localStorage`. When the website is opened again, the saved theme preference is read and restored.

## Design and Responsiveness

The website uses peach, light blue, mint, slate blue and white as its main colour palette.

Flexbox and CSS Grid are used to create the page layouts.

Responsive breakpoints are provided at:

- 768px for tablets
- 480px for mobile devices

Multi-column layouts stack vertically on smaller screens and the navigation changes into a mobile menu.

## Accessibility

The website uses semantic HTML elements including `header`, `nav`, `main`, `section`, `article` and `footer`.

Form inputs use associated labels, images contain alternative text, and navigation is implemented using React Router Link and NavLink components.

## Known Limitations

- The contact form performs client-side validation but does not send the message to a backend or external email service.
- The mobile navigation menu is based on the existing checkbox-based responsive navigation implementation.
- Project information is stored locally rather than being retrieved from an external API.

## AI Assistance Disclosure

Generative AI was used as a learning and debugging aid while converting the original HTML and CSS portfolio into React.

It was used to understand React components, JSX, props, prop drilling, JavaScript arrays and objects, the `map()` method, `useState`, `useEffect`, React Router, controlled forms and project organization.

The code, project structure and functionality were reviewed and adapted while learning how each part works.

Video Link - https://drive.google.com/file/d/1cS2vNqhundvRsNSf5TWHshqjtyYzJlLW/view?usp=drive_link