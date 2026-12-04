# 💱 Currency Convertor 

<p>A simple and responsive Currency Converter application built with React.js, Vite, and Tailwind CSS. This application allows users to convert one currency into another using exchange rates fetched from an external API. Users can easily select currencies, enter an amount, and get the converted value.</p>

## 📸 Preview

![Background Changer Preview](./screenshots/currencyConvertor.png)

## ✨ Features

- <b>Currency Conversion:</b> Convert amounts from one currency to another.

- <b>Multiple Currencies:</b> Select from different currencies.

- <b>Real-Time Exchange Rates:</b> Fetch the latest available exchange rates using an external API.

- <b>Swap Currencies:</b> Quickly switch between the source and target currencies.

- <b>Custom Amount:</b> Enter any amount to calculate the converted value.

- <b>Responsive Design:</b> Works smoothly across different screen sizes.

- <b>Dynamic Updates:</b> Automatically update the converted amount when the input or selected currencies change.

## 🛠️ Technologies Used

- **React** – Building the user interface.
- **Vite** – Fast development server and build tool.
- **Tailwind CSS** – Styling and responsive design.
- **JavaScript (ES6+)** – Application logic.
- **Currency Exchange Rate API** - For Currency Conversion.

## 📂 Project Structure

```text
07_currency-Convertor/
├── public/
├── screenshots/
│    └── currencyConvertor.png
├── src/
│   ├── components/
│   │       ├── index.js
│   │       └── InputBox.jsx
│   ├── hooks/
│   │       └── userCurrencyInfo.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

## 📚 What I Learned

While building this project, I practiced and improved my understanding of the following React and JavaScript concepts:

- <b>useState:</b> Managing input amounts, selected currencies, and converted results.

- <b>useEffect:</b> Fetching exchange rates when the selected currency changes.

- <b>Custom Hooks:</b> Reusing currency conversion logic across components.

- <b>API Integration:</b> Fetching exchange rate data from an external API.

- <b>Fetch API:</b> Making HTTP requests and handling API responses.

- <b>Async/Await:</b> Handling asynchronous operations.

- <b>Event Handling:</b> Managing user interactions such as currency selection and swapping.

- <b>Controlled Components:</b> Managing form inputs through React state.

- <b>Conditional Rendering:</b> Displaying conversion results based on available data.

- <b>Tailwind CSS:</b> Creating a responsive and user-friendly interface.


## 👨‍💻 Author

**Khairul Hoque**

- GitHub: [@khairulhoque-cs](https://github.com/khairulhoque-cs)

---

⭐ If you like this project, consider giving it a star on GitHub!
