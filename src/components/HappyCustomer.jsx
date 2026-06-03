import { useState, useEffect } from 'react';
import axios from 'axios';

const GALLERY_API = "http://localhost:5000/api/v1/gallery";

const HappyCustomer = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Fetch images from API on mount
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    axios
      .get(GALLERY_API)
      .then(res => {
        if (!ignore && res.data?.success && Array.isArray(res.data.data)) {
          const allImages = res.data.data.flatMap(
            gallery =>
              Array.isArray(gallery.images)
                ? gallery.images
                    .map(img =>
                      img?.image?.url
                        ? { image: img.image.url }
                        : null
                    )
                    .filter(Boolean)
                : []
          );
          setImages(allImages);
        }
      })
      .catch(() => setImages([]))
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => { ignore = true; };
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide(prevSlide =>
      images.length
        ? (prevSlide + 1) % images.length
        : 0
    );
  };

  const previousSlide = () => {
    setCurrentSlide(prevSlide =>
      images.length
        ? (prevSlide - 1 + images.length) % images.length
        : 0
    );
  };

  // Autoplay functionality using useEffect
  useEffect(() => {
    if (!images.length) return;
    let autoplayInterval;
    if (isAutoplay) {
      autoplayInterval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % images.length);
      }, 3000);
    }
    return () => clearInterval(autoplayInterval);
    // eslint-disable-next-line
  }, [isAutoplay, images.length]);

  // On images length change, reset slide if out of bounds
  useEffect(() => {
    if (currentSlide >= images.length) setCurrentSlide(0);
  }, [images.length]); // eslint-disable-line

  const handleMouseEnter = () => setIsAutoplay(false);
  const handleMouseLeave = () => setIsAutoplay(true);

  return (
    <div className="bg-white">
      <section className="text-red py-5">
        <div className="container mx-auto px-4">
          <div className="p-5 rounded-lg">
            {/* Image Slider with Thumbnails */}
            <div className="mt-12 w-full max-w-6xl mx-auto">
              <h3 className="text-2xl font-bold mb-6 text-center text-red-600">
                Our Gallery
              </h3>
              {/* Loading state */}
              {loading ? (
                <div className="w-full flex flex-col items-center py-12">
                  <div className="animate-spin text-red-500 mb-2" style={{fontSize: 40}}>
                    <svg className="inline w-10 h-10" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-30" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-80" fill="currentColor" d="M22 12a10 10 0 01-10 10V20a8 8 0 108-8h2z"/>
                    </svg>
                  </div>
                  <span className="text-gray-500">Loading Images...</span>
                </div>
              ) : images.length === 0 ? (
                // No images found
                <div className="w-full flex items-center justify-center min-h-[200px]">
                  <span className="text-lg text-gray-400">No gallery images available</span>
                </div>
              ) : (
                <>
                  {/* Main Slider */}
                  <div
                    className="relative slider-container rounded-lg overflow-hidden shadow-lg mb-6 group"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div
                      className="flex transition-transform duration-500"
                      style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                      {images.map((img, index) => (
                        <img
                          key={index}
                          src={img.image}
                          alt={`Gallery Image ${index + 1}`}
                          className="min-w-full object-contain"
                          style={{ backgroundColor: "transparent", maxHeight: "400px", height: "400px" }}
                        />
                      ))}
                    </div>

                    {/* Left/Previous Button */}
                    <button
                      onClick={previousSlide}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                      aria-label="Previous Slide"
                      type="button"
                      disabled={!images.length}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                      </svg>
                    </button>

                    {/* Right/Next Button */}
                    <button
                      onClick={nextSlide}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                      aria-label="Next Slide"
                      type="button"
                      disabled={!images.length}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                    {/* Play/Pause Button */}
                    <button
                      onClick={() => setIsAutoplay((a) => !a)}
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white p-2 rounded-full bg-gradient-to-r from-[#ff6d4d] via-[#ff3c2a] to-[#ff94a1] bg-opacity-90 hover:bg-opacity-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                      style={{
                        background: "linear-gradient(90deg, #ff6d4d 0%, #ff3c2a 60%, #ff94a1 100%)"
                      }}
                      aria-label={isAutoplay ? "Pause Autoplay" : "Play Autoplay"}
                      type="button"
                      disabled={!images.length}
                    >
                      {isAutoplay ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
                        </svg>
                      )}
                    </button>
                  </div>

                  {/* Thumbnail Navigation */}
                  <div className="flex justify-center space-x-2 overflow-x-auto pb-2">
                    {images.map((img, index) => (
                      <img
                        key={index}
                        src={img.image}
                        alt={`Thumbnail ${index + 1}`}
                        className={`thumbnail w-16 h-16 rounded-lg border-2 border-transparent object-cover cursor-pointer transition-all duration-300 ${currentSlide === index ? 'active border-[#ff3c2a] scale-110 shadow-lg' : ''}`}
                        onClick={() => goToSlide(index)}
                        style={{
                          backgroundColor: "transparent",
                          borderImage: currentSlide === index
                            ? "linear-gradient(90deg,#ff3c2a 0,#ff6d4d 60%,#ff94a1 100%) 1"
                            : undefined,
                        }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HappyCustomer;
