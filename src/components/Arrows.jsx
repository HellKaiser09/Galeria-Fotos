import React from "react";
import { GrCaretPrevious } from "react-icons/gr"
import { GrCaretNext } from "react-icons/gr";

function Flechas({prevSlide, nextSlide}){
    return(
        <div className="flechas">
            <span className="previa" onClick={prevSlide}> <GrCaretPrevious/></span>
            <span className="siguiente" onClick={nextSlide}><GrCaretNext /></span>
        </div>
    );
}

export default  Flechas;