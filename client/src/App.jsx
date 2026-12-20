import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import AddApplication from './pages/AddApplication';
import EditApplication from './pages/EditApplication';
import ApplicationDetails from './pages/ApplicationDetails';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <Toaster position='top-right' toastOptions={{ duration: 3500 }} />
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Dashboard />} />
          <Route path='/applications' element={<Applications />} />
          <Route path='/applications/new' element={<AddApplication />} />
          <Route path='/applications/:id' element={<ApplicationDetails />} />
          <Route path='/applications/:id/edit' element={<EditApplication />} />
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}