# 🛒 E-Commerce Frontend App

![Next.js](https://img.shields.io/badge/Next.js-13+-black?logo=next.js)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css\&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-State%20Management-orange)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

A modern and responsive e-commerce frontend application built using Next.js, Tailwind CSS, and Zustand.
This project demonstrates a complete shopping flow from product listing to checkout and order success.

---

## 🚀 Live Demo

👉 https://ecommerce-frontend-mu-flame.vercel.app/

---

## 📸 Screenshots

### 🏠 Home Page

![Home](./screenshots/home.png)

### 🛒 Cart Page

![Cart](./screenshots/cart.png)

### 💳 Checkout Page

![Checkout](./screenshots/checkout.png)

### 🎉 Success Page

![Success](./screenshots/success.png)

---

## ✨ Features

* 🛍 Product listing (API integration)
* ➕ Add to Cart (Zustand state management)
* 🛒 Cart page with quantity & total price
* 💾 Persistent cart (localStorage)
* ⚡ Realtime cart badge (navbar)
* 💳 Checkout page with form validation
* 🎉 Order success page with Order ID & confetti animation
* 📱 Fully responsive design

---

## 🛠 Tech Stack

* ⚛️ Next.js (App Router)
* 🎨 Tailwind CSS
* 🧠 Zustand (state management)
* 🎊 canvas-confetti (animation)

---

## 📂 Project Structure

```
app/
 ├── page.tsx
 ├── cart/page.tsx
 ├── checkout/page.tsx
 ├── success/page.tsx

components/
 ├── Navbar.tsx
 ├── product/ProductCard.tsx

store/
 ├── cartStore.ts
```

---

## 📦 Installation

```bash
git clone https://github.com/AY007-dev/ecommerce-frontend.git
cd ecommerce-frontend
npm install
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

## 🧪 Demo Flow

1. Browse products
2. Add items to cart
3. Go to cart page
4. Proceed to checkout
5. Fill in details
6. Place order 🎉

---

## 💼 Use Case

This project is built as a portfolio project to demonstrate:

* Frontend development skills
* State management using Zustand
* Modern UI/UX practices
* Real-world e-commerce flow

---

## 👨‍💻 Author

**Achmad Fathi**
Frontend Web Developer

* GitHub: https://github.com/AY007-dev
* Email: [achmad.fathi.dev@gmail.com](mailto:achmad.fathi.dev@gmail.com)

---

## ⭐ Future Improvements

* 🔐 Authentication (login/register)
* 💳 Payment integration (Midtrans / Stripe)
* 📦 Order history
* 🌙 Dark mode

---

## 🌟 Support

If you like this project, please ⭐ the repository on GitHub!
