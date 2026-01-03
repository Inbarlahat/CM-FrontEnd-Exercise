# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

-   [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
-   [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# ControlMonkey Exercise Boilerplate

Add AntD and Actions functions for endpoint mock

## Technical Decisions in the Exercise

-   **Metric Handling (Coverage Column)**: Since the property `totalResources` was not present in the provided mock data, I utilized `resourceCount` as the denominator for the coverage calculation (`managedResources / resourceCount`) to accurately represent the percentage of managed resources.
-   **Responsive Navigation**: Configured the table with horizontal and dynamic vertical scrolling to ensure the dashboard remains usable on all screen sizes.
-   **Error Handling**: Implemented `.catch()` blocks on API calls with AntD UI notifications to ensure the user is informed if a data fetch fails.
