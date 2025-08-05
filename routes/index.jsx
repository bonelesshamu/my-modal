import React from 'react';

import { Route, Routes } from 'react-router-dom';

import Home from '../components/Home';
import NotFound from '../components/NotFound';

const IndexRoutes = React.FC = () => {
  return (
    <Routes>
      <Route path="members" element={<Members />} />
      <Route path="members/:memberId" element={<Member />} />
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default IndexRoutes;