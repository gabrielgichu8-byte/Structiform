function ProjectGallery() {
  try {
    const [activeFilter, setActiveFilter] = React.useState('All');
    
    const filters = ['All', 'Living Rooms', 'Offices', 'Renovations', 'Kitchens'];
    
    const [projects, setProjects] = React.useState([]);

    React.useEffect(() => {
      loadProjects();
    }, []);

    const loadProjects = async () => {
      const result = await trickleListObjects('project', 6, true);
      setProjects(result.items.map(p => ({
        id: p.objectId,
        title: p.objectData.title,
        category: p.objectData.category,
        image: p.objectData.image
      })));
    };

    const filteredProjects = activeFilter === 'All' 
      ? projects 
      : projects.filter(p => p.category === activeFilter);

    return (
      <section className="py-10 sm:py-12 md:py-16 bg-gray-50" data-name="gallery" data-file="components/ProjectGallery.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8">Featured Projects</h3>
          
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  activeFilter === filter 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'bg-white text-[var(--secondary-color)] hover:bg-gray-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer">
                <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
                <div className="p-5">
                  <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                  <p className="text-[var(--secondary-color)]">{project.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('ProjectGallery component error:', error);
    return null;
  }
}