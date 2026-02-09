import React from "react";

function SliderContent({ activeIndex, sliderImage }){
    return (
        <section>
            {sliderImage.map((slide, index) => (
                <div
                    key={index}
                    className={index === activeIndex ? "slides active" : "slides inactive"}
                    style={{ 
                        display: index === activeIndex ? 'block' : 'none',
                        zIndex: index === activeIndex ? 1 : 0
                    }}
                >
                    <img className="slide-image" src={slide.url} alt={slide.title} />
                    <h2 className="slide-title">{slide.title}</h2>
                </div>
            ))}
        </section>
    );
}

export default SliderContent;