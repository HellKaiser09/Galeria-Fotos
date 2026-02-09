import React, { useEffect, useState } from "react";
import SliderContent from "./SliderContent";
import Dots from "./puntos";
import SliderImage from "./SliderImage"; 
import Flechas from "./Arrows";
import "./Slider.css"

function Slider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [viewMode, setViewMode] = useState('slider');
    const len = SliderImage.length - 1;

    const nextSlide = () => {
        setActiveIndex(activeIndex === len ? 0 : activeIndex + 1);
    };

    const prevSlide = () => {
        setActiveIndex(activeIndex < 1 ? len : activeIndex - 1);
    };

    useEffect(() => {
        if (viewMode !== 'slider') return;
        
        const interval = setInterval(() => {
            setActiveIndex((prevIndex) => (prevIndex === len ? 0 : prevIndex + 1));
        }, 5000);
        return () => clearInterval(interval);
    }, [len, viewMode]);

    const handleGridItemClick = (index) => {
        setActiveIndex(index);
        setViewMode('slider');
        // Scroll suave al top al cambiar a slider
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <div className="view-toggle">
                <button 
                    className={viewMode === 'slider' ? 'active' : ''}
                    onClick={() => {
                        setViewMode('slider');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                >
                    SLIDER
                </button>
                <button 
                    className={viewMode === 'grid' ? 'active' : ''}
                    onClick={() => setViewMode('grid')}
                >
                    GRID
                </button>
            </div>

            <div className={`slider-contenedor ${viewMode}-view`}>
                {viewMode === 'slider' ? (
                    <div className="slider-inner-container">
                        <SliderContent activeIndex={activeIndex} sliderImage={SliderImage} />
                        <Flechas prevSlide={prevSlide} nextSlide={nextSlide} />
                        <Dots
                            activeIndex={activeIndex}
                            sliderImage={SliderImage} 
                            onClick={(index) => setActiveIndex(index)}
                        />
                    </div>
                ) : (
                    <div className="grid-view-container">
                        <div className="grid-container">
                            {SliderImage.map((slide, index) => (
                                <div 
                                    key={index} 
                                    className="grid-item" 
                                    onClick={() => handleGridItemClick(index)}
                                >
                                    <img src={slide.url} alt={slide.title} />
                                    <h3 className="grid-item-title">{slide.title}</h3>
                                    <p className="grid-item-description">{slide.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Slider;