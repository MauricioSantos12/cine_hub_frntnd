# CineHub

A movie application that consumes an API to show movies. The application shows movies categorized by genre and allows filtering by text.

## Features

- Fast Refresh with either [Babel](https://babeljs.io/) or [SWC](https://swc.rs/)
- ESLint configuration with some basic rules
- API consumption to show movies
- Movies categorized by genre
- Filtering by text

## How it works

The application fetches movies from an API and stores them in state. The movies are then displayed in a categorized list, with each category showing its respective movies. The user can filter the movies by entering text in the search bar, which will update the list of movies in real-time.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

