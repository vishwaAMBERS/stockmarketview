import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-dark text-main flex flex-col">
            <Navbar />
            <main className="flex-1 page-container py-8 fade-in">
                {children}
            </main>
            <footer className="text-center py-6 text-muted border-t border-white/5 mt-auto">
                <p>© 2024 TradeView. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
