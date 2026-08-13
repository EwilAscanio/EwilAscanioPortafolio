import { TECH_STACK } from '../data';
import * as Icons from 'lucide-react';

export default function BrandsCarousel() {
  const infiniteBrands = [...TECH_STACK, ...TECH_STACK, ...TECH_STACK, ...TECH_STACK];

  const renderBrandIcon = (iconName, className = 'w-4 h-4') => {
    const IconComponent = Icons[iconName] || Icons.Code2;
    return <IconComponent className={className} />;
  };

  return (
    <div className="relative overflow-hidden select-none py-10">
      <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      <div className="w-full overflow-hidden flex whitespace-nowrap">
        <div className="flex gap-16 items-center animate-carousel shrink-0">
          {infiniteBrands.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-2.5 transition-all duration-300 grayscale opacity-45 hover:grayscale-0 hover:opacity-100 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center text-white shadow-md">
                {renderBrandIcon(tech.iconName)}
              </div>
              <span className="font-display text-base sm:text-lg font-bold tracking-[0.15em] text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
