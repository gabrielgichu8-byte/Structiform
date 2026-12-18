function Hero({ onBookingClick }) {
  try {
    return (
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-10 sm:py-16 md:py-20" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-dark)] mb-4 sm:mb-6">
                Transform Your Space with Expert Design
              </h2>
              <p className="text-base sm:text-lg text-[var(--secondary-color)] mb-6 sm:mb-8">
                Professional interior design and consultancy services that bring your vision to life. From living rooms to offices, we create spaces that inspire.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <button onClick={onBookingClick} className="btn-primary w-full sm:w-auto">Book Now</button>
                <a href="projects.html" className="btn-secondary w-full sm:w-auto text-center">View Projects</a>
              </div>
            </div>
            
            <div className="relative mt-6 md:mt-0">
              <div className="bg-[var(--primary-color)] bg-opacity-10 rounded-2xl p-4 sm:p-6 md:p-8">
                <img 
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80" 
                  alt="Modern interior design" 
                  className="rounded-lg shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}
