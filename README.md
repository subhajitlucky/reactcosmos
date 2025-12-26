# React Cosmos 🌌

An interactive, visual-first educational microsite that teaches React from fundamentals to advanced internal concepts.

## 🚀 How to Run

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Start the development server:**
    ```bash
    npm run dev
    ```
3.  **Build for production:**
    ```bash
    npm run build
    ```

## 🧠 What is Simulated?

This project uses high-fidelity simulations to visualize React's internal behavior:
- **Hook Tracker:** Visualizes the linked list of hook objects maintained by Fiber nodes.
- **Fiber Tree:** Shows the tree structure React uses for reconciliation and diffing.
- **Render Cycle:** Demonstrates the separation between the Render and Commit phases.

## ⚠️ Limitations

The visualizations are *simulations* designed for educational clarity. They do not hook into the actual React internals of the browser (which would require React DevTools APIs), but rather react to the code and concepts presented in each module.