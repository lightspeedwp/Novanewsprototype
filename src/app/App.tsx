import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';

/**
 * App — root component for Nova News.
 *
 * Uses React Router v7 Data Mode (RouterProvider).
 */
function App() {
  return <RouterProvider router={router} />;
}

export default App;