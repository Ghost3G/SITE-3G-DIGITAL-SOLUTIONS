import { garageBrands } from '@/lib/garage';

export function GarageBrandStrip({ compact = false }: { compact?: boolean }) {
  const loop = [...garageBrands, ...garageBrands];

  return (
    <div className={`brand-marquee ${compact ? 'brand-marquee-compact' : ''}`}>
      <div className="brand-marquee-track">
        {loop.map((brand, index) => (
          <div key={`${brand.id}-${index}`} className="brand-marquee-item" title={brand.name}>
            {brand.logo ? <img src={`/brand/cars/${brand.id}.svg`} alt="" /> : null}
            <span>{brand.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
