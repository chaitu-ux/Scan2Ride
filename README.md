# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
  




=============
My project is Scan2Ride, a real-time student bus tracking and attendance management system. The main purpose of the project is to make student bus attendance easier and provide better visibility to administrators. When a student boards the bus, the driver’s device can scan the barcode on the student’s ID card, and the attendance is recorded. The system has separate Admin and Driver roles. Admins can manage students, buses, drivers and attendance, while drivers can perform scanning and access bus-related information. I developed the frontend using React and Vite, and used React Router for navigation, ZXing for barcode scanning, Axios for API communication, Socket.IO for real-time updates, and React Leaflet for maps.