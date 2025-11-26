import React, { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '../../icons';

interface ImageCarouselProps {
    images: string[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const goToNext = () => {
        const isLastSlide = currentIndex === images.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    return (
        <div className="h-64 relative group mt-3">
            <div
                style={{ backgroundImage: `url(${images[currentIndex]})` }}
                className="w-full h-full bg-center bg-cover duration-500"
            ></div>
            {images.length > 1 && (
                <>
                    <div onClick={goToPrevious} className="absolute top-1/2 -translate-y-1/2 left-3 text-2xl text-white cursor-pointer bg-black/30 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowLeftIcon size={20} />
                    </div>
                    <div onClick={goToNext} className="absolute top-1/2 -translate-y-1/2 right-3 text-2xl text-white cursor-pointer bg-black/30 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRightIcon size={20} />
                    </div>
                </>
            )}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex justify-center space-x-1.5">
                {images.map((_, slideIndex) => (
                    <div
                        key={slideIndex}
                        onClick={() => setCurrentIndex(slideIndex)}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-all ${currentIndex === slideIndex ? 'bg-white scale-110' : 'bg-white/50'}`}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;