# React Auth UI (Signup & Login)

This project implements a **responsive authentication UI** using React and Tailwind CSS.  
It includes **Signup & Login forms** with validation, floating labels, password visibility toggle, and error handling.  

---

## 🚀 Features
- **Signup Form**
  - Fields: Name, Username, Email, Phone, Password, Confirm Password.
  - Responsive (fields side by side on large screens, stacked on small screens).
  - Validations:
    - Name → Only alphabets
    - Username → Alphanumeric + special characters
    - Email → Only Gmail addresses allowed
    - Phone → Must include country code (`+91xxxxxxxxxx`)
    - Password → Alphanumeric + special chars, cannot match username
    - Confirm Password → Must match password
  - Eye icon to toggle password visibility.

- **Login Form**
  - Floating labels for inputs.
  - Green border + label highlight on focus.
  - Validation applied for username/email and password.
  - Eye icon for password toggle.

- **General**
  - Error messages shown below inputs.
  - Toggle between Login and Signup.
  - Clean responsive UI with Tailwind.

---

## 🛠️ Tech Stack
- **React.js** (functional components + hooks)
- **Tailwind CSS** (utility-first styling)
- **Lucide-react** (eye icon for password visibility)


