# Eden Food & Natural Products

Premium, naturally processed agricultural products sourced from the Elgon highlands of Uganda. Zero additives. Maximum nutrition.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Runtime**: [Bun](https://bun.sh/)
- **Styling**: Vanilla CSS (with a dark green and cream theme)
- **Forms**: [Web3Forms](https://web3forms.com/) for contact form submissions.

## 🛠️ Getting Started

To get started with the project locally, follow these steps:

### Prerequisites

Make sure you have [Bun](https://bun.sh/) installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ionatech2025/eden-foods.git
   cd eden-foods
   ```

2. **Install dependencies**:
   ```bash
   bun install
   ```

3. **Run the development server**:
   ```bash
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🤝 Guide for Collaborators

Welcome! We are excited to have you collaborate on this project. To maintain a clean and consistent codebase, please follow these guidelines:

### 🌿 Branching & Pull Requests

- **Main Branch**: The `main` branch should always contain stable, production-ready code.
- **Feature Branches**: Create a new branch for every feature or bug fix:
  ```bash
  git checkout -b feature/your-feature-name
  ```
- **Pull Requests**: Submit a Pull Request to `main` when your feature is complete. Ensure it is reviewed before merging.

### 🎨 Design & Styling

- We use **Vanilla CSS** with a custom color palette defined in `app/layout.tsx` (Cream, Green Deep, Gold, etc.).
- Always use CSS variables where applicable (e.g., `color: var(--green-deep)`) to maintain theme consistency.
- Maintain document integrity: Preserve existing comments and structure unless specifically asked to change them.

### 🖼️ Assets & Images

- **Logo**: The site logo is located at `public/logo.png`. If you update it, ensure it is cropped tightly to remove extra whitespace and optimized for size (the current file is ~2.2MB).
- **Product Images**: All product images are stored in the `public/` directory. Name them descriptively (e.g., `moringa_powder.png`).

### 📧 Contact Form (Web3Forms)

- The contact form on the home page uses **Web3Forms**.
- To test or use it, make sure to replace the placeholder `YOUR_ACCESS_KEY_HERE` in `app/page.tsx` with your actual Web3Forms access key.

---
*Built with ❤️ for Eden Food & Natural Products.*
