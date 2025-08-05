import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfirmProvider } from './ConfirmContext';

import Home from './page/home';
import Page1 from './page/page1';
import Page2 from './page/page2';

function App() {
    return (
        <ConfirmProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/page1" element={<Page1 />} />
                    <Route path="/page2" element={<Page2 />} />
                </Routes>
            </BrowserRouter>
        </ConfirmProvider>
    );
}

export default App;