import { useState, useEffect } from 'react';
import { Star, Sparkles } from 'lucide-react';

const testimonials = [
{
  name: 'Aaliyah F.',
  role: 'Patient',
  text: 'EH Eye Hospital took excellent care of me during my eye surgery. The doctors and staff were very professional and kind.',
  rating: 5,
},
{
  name: 'Hassan M.',
  role: 'Local Resident',
  text: 'I always receive genuine care at EH Eye Hospital. The staff is attentive and makes you feel comfortable.',
  rating: 5,
},
{
  name: 'Zainab Beevi',
  role: 'Senior Citizen',
  text: 'The hospital staff ensures I follow my eye treatment correctly and are always very helpful and polite.',
  rating: 5,
},
{
  name: 'Imran K.',
  role: 'Neighbour',
  text: 'EH Eye Hospital provides reliable and friendly eye care. Everything is organized and the staff is very cooperative.',
  rating: 5,
},
{
  name: 'Maryam P.',
  role: 'Patient',
  text: 'I am very satisfied with the cataract surgery I had here. The doctors explained everything clearly and the staff was amazing.',
  rating: 5,
},


];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <section id="testimonials" className="section-padding bg-muted/20">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
<span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
bg-[#E84D3D]/10 border border-[#E84D3D]/30 text-[#E84D3D] 
text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
            Testimonials
            <Sparkles className="w-4 h-4" />
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
            What Our{" "}
            <span className="text-gradient">
              Patients Say
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from real patients
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="flex flex-col items-center">
          <div 
            className={`w-full max-w-2xl mb-8 transition-all duration-500 ${
              isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
            }`}
          >
            <div className="p-8 md:p-10 bg-card rounded-3xl border border-border/50 shadow-xl">
              {/* Avatar */}
              {/* <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-accent/20 shadow-lg">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div> */}
                  {/* Verified Badge */}
                  {/* <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br from-accent to-coral-dark flex items-center justify-center border-2 border-card shadow-lg">
                    <Star className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
              </div> */}

              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-amber-400 text-amber-400 mx-1"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-foreground text-lg md:text-xl text-center mb-6 leading-relaxed italic">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Name and Role */}
              <div className="text-center">
                <p className="font-bold text-xl text-foreground mb-1">
                  {testimonials[currentIndex].name}
                </p>
                {/* <p className="text-muted-foreground text-sm">
                  {testimonials[currentIndex].role}
               </ p> */}
              </div>
            </div>
          </div>

          {/* Dots Navigation */}
    <div className="flex justify-center space-x-3">
  {testimonials.map((_, index) => (
    <button
      key={index}
      onClick={() => {
        if (!isAnimating) {
          setIsAnimating(true);
          setCurrentIndex(index);
          setTimeout(() => setIsAnimating(false), 500);
        }
      }}
      className={`h-3 rounded-full transition-all duration-300 ${
        currentIndex === index
          ? "w-10 shadow-glow"
          : "w-3 hover:w-6"
      }`}
      style={{ backgroundColor: "#E84D3D" }}
      aria-label={`Show testimonial ${index + 1}`}
    />
  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;