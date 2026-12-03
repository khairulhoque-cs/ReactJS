# React Props & Components Practice

A simple React project built to understand the fundamentals of React components and props. This project demonstrates how to create reusable components, pass data from a parent component to a child component, and use default values when props are not provided.

## 🚀 Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Vite

## 📚 Concepts Covered

### 1. React Components
- Creating functional components.
- Importing and exporting components.
- Reusing components in different parts of an application.

### 2. Props (Properties)
- Passing data from parent components to child components.
- Accessing props inside child components.
- Using props to make components dynamic and reusable.

### 3. Props Destructuring
- Extracting individual properties from props.
- Using destructuring in component parameters.

```jsx
function Card({ username, price }) {
    return (
        <div>
            <h2>{username}</h2>
            <p>{price}</p>
        </div>
    );
}
```

### 4. Default Props Values
- Setting default values for props.
- Handling cases where props are not provided.

```jsx
function Card({ username = "NaN", price = 0.00 }) {
    return (
        <div>
            <h2>{username}</h2>
            <p>{price}</p>
        </div>
    );
}
```

### 5. Tailwind CSS
- Using utility classes for styling.
- Flexbox layouts.
- Background colors, padding, margins, and border radius.
- Creating responsive and reusable UI elements.

## 📂 Project Structure

```text
04_tailwind-props/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── Card.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Learning Objective

The main objective of this project is to understand how React components communicate through props and how reusable components can be created using props and default values.

## 👨‍💻 Author

**Khairul Hoque**

- GitHub: [khairulhoque-cs](https://github.com/khairulhoque-cs)

---

⭐ This project is part of my React.js learning journey.