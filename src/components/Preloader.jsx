import React from 'react';
import './Preloader.css';

const Preloader = () => {
    return (
        <div id="preloader">
            <div id="status">
                <div className="loader-revolve">
                    <span></span>
                </div>
            </div>
        </div>
    );
};

export default Preloader;
