# 🌿 NutriPath – Healthy Meal Plans

NutriPath is a meal-planning web app that builds a daily breakfast, lunch and dinner plan around the user's health goals, the foods they like, and their allergies. It includes Nigerian meals and tips alongside international ones.

It works in the browser, can be installed on a phone like an app, and works offline.

## Features

- **Personal onboarding:** name, weight, height, age, sex, activity level, health goals, liked and disliked foods (a balanced mix of carbs, proteins and fruit/veg is required), allergies and a weekly cheat day
- **Health goals:** weight loss, weight gain, diabetes, high blood pressure, high cholesterol, PCOS, anaemia, ulcer/acid reflux, general healthy eating
- **Daily meal plan:** a main meal plus 2 alternatives for each meal, with calories, protein, carbs, fat, what each meal is rich in and why it suits the user
- **Safety filters:** meals containing the user's allergens or disliked foods, or that don't suit their condition, are never shown
- **Calorie target:** worked out with the Mifflin-St Jeor formula, adjusted for activity and goal, with healthy snack suggestions when the plan comes in under it
- **Cheat days:** one day a week where dinner becomes a treat, with extra care for conditions like diabetes
- **Meal reminders:** notifications at breakfast, lunch and dinner time (while the app is open)
- **Progress tracking:** mark meals as eaten, day streaks, a 7-day overview and a weight chart
- **Nigerian touch:** swallow, ofada rice, egusi, okra soup, moi moi, pepper soup and more, with local food names and Nigerian health tips
- **Extras:** health tips, facts, FAQs, healthy swaps and a hand-based portion guide; light and dark mode

All data is stored on the user's own device (`localStorage`). There are no accounts and nothing is sent to a server.

## Tech

- [React](https://react.dev) + [Vite](https://vite.dev)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) for installing and offline support
- Hosted on [Netlify](https://www.netlify.com/) (settings in `netlify.toml`)

## Running it locally

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the app at http://localhost:5173
npm run build    # build the production version into dist/
npm run preview  # preview the production build at http://localhost:4173
npm run lint     # check the code for problems
```

Offline support and installing only work in the built version (`npm run build` then `npm run preview`), not in `npm run dev`.

## Project structure

```
src/
  components/   Screens and UI pieces (onboarding, today's plan, settings, progress…)
  data/         Meals, snacks, food lists, health goals, tips, facts and FAQs
  utils/        Recommendation logic, calorie maths, notifications, progress tracking
public/         App icons and the notification service-worker code
```

To add a meal, add it to `MEALS` in `src/data/meals.js`. While `npm run dev` is running, the browser console checks every meal's tags and shows how many meals suit each health goal.

## Disclaimer

NutriPath gives general healthy-eating suggestions. It is not medical advice. Calorie values are estimates. Anyone with a health condition should follow their doctor's or dietitian's advice.
