import { useState, useMemo, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { icons, categories } from './data/icons';
import { IconCard } from './components/IconCard';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const heroRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    if (logoRef.current) {
      tl.fromTo(logoRef.current, 
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 1, ease: "elastic.out(1, 0.5)" }
      );
    }
    
    if (titleRef.current) {
      tl.fromTo(titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.5"
      );
    }
    
    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      );
    }
  }, []);

  const filteredIcons = useMemo(() => {
    return icons.filter(icon => {
      const matchesSearch = icon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           icon.icon.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           icon.animation.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || icon.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const animateLogo = () => {
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        rotation: "+=360",
        duration: 0.8,
        ease: "power2.inOut"
      });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero Section */}
      <header ref={heroRef} className="relative overflow-hidden">
        {/* Background decorations */}
       
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            {/* Logo */}
            <div 
              className="inline-flex items-center justify-center w-24 h-24 bg-zinc-700 rounded-3xl  mb-8 cursor-pointer"
              onMouseEnter={animateLogo}
            >
              <span
                ref={logoRef}
                className="material-symbols-outlined text-white"
                style={{ fontSize: '48px', fontVariationSettings: "'FILL' 0, 'wght' 300" }}
              >
                auto_awesome
              </span>
            </div>
            
            {/* Title */}
            <h1 
              ref={titleRef}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6"
            >
              IconMotion
            </h1>
            
            {/* Subtitle */}
            <p 
              ref={subtitleRef}
              className="text-xl sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
            >
              {icons.length}+ animated Material Icons with GSAP. Hover on icons, preview animations, and copy code for your projects.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mb-12">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-zinc-600" style={{ fontVariationSettings: "'FILL' 0" }}>
                  widgets
                </span>
                <span className="text-zinc-600 font-medium">{icons.length}+ Icons</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-zinc-600" style={{ fontVariationSettings: "'FILL' 0" }}>
                  animation
                </span>
                <span className="text-zinc-600 font-medium">15 Animations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-zinc-600" style={{ fontVariationSettings: "'FILL' 0" }}>
                  speed
                </span>
                <span className="text-zinc-600 font-medium">Adjustable Speed</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-zinc-600" style={{ fontVariationSettings: "'FILL' 0" }}>
                  line_weight
                </span>
                <span className="text-zinc-600 font-medium">Adjustable Thickness</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" style={{ fontVariationSettings: "'FILL' 0" }}>
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search icons, animations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-zinc-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-zinc-700 placeholder-zinc-400"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Category Filter */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === 'All'
                  ? 'bg-zinc-800 text-white shadow-md border-2 border-white'
                  : 'bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200'
              }`}
            >
              All ({icons.length})
            </button>
            {categories.map(category => {
              const count = icons.filter(i => i.category === category).length;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-zinc-800 text-white shadow-md border-2 border-white'
                      : 'bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results count */}
        <div className="text-center mb-8">
          <p className="text-zinc-400">
            Showing <span className="font-semibold text-blue-500">{filteredIcons.length}</span> icons
            {searchQuery && <span> for "{searchQuery}"</span>}
          </p>
        </div>

        {/* Icons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredIcons.map((icon, index) => (
            <IconCard key={`${icon.icon}-${index}`} iconData={icon} />
          ))}
        </div>

        {/* No results */}
        {filteredIcons.length === 0 && (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-zinc-300 mb-4 block" style={{ fontVariationSettings: "'FILL' 0" }}>
              search_off
            </span>
            <h3 className="text-xl font-medium text-zinc-600 mb-2">No icons found</h3>
            <p className="text-zinc-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="material-symbols-outlined text-zinc-800" style={{ fontVariationSettings: "'FILL' 0" }}>
                auto_awesome
              </span>
              <span className="font-bold text-xl text-zinc-800">
                IconMotion
              </span>
            </div>
            <p className="text-zinc-500 text-sm mb-4">
              Animated Material Icons with GSAP for your web projects
            </p>
            <div className="flex justify-center gap-6 text-sm text-zinc-500">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 0" }}>
                  code
                </span>
                Built with React + GSAP
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 0" }}>
                  favorite
                </span>
                Material Symbols
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
