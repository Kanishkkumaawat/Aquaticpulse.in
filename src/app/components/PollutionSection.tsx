import React from 'react';
import AppImage from '@/components/ui/AppImage';

const pollutionTypes = [
{
  id: 'poll-plastic',
  title: 'Plastic Pollution',
  stat: '8M tonnes',
  statLabel: 'enter oceans yearly',
  description: '80% of ocean plastic originates from land-based sources. Over 700 marine species have been documented ingesting or becoming entangled in plastic debris.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19891427c-1772789033323.png",
  imageAlt: 'Dense plastic waste and debris floating on ocean surface showing scale of plastic pollution crisis',
  severity: 'Critical',
  severityColor: 'text-red-400 bg-red-400/10'
},
{
  id: 'poll-ghost',
  title: 'Ghost Nets',
  stat: '640,000',
  statLabel: 'tonnes lost annually',
  description: 'Abandoned, lost, or discarded fishing gear accounts for 46% of the Great Pacific Garbage Patch and kills over 100,000 marine mammals each year.',
  image: "https://images.unsplash.com/photo-1571990001978-687b126b13bb",
  imageAlt: 'Abandoned fishing nets entangled around coral reef structures in murky ocean water',
  severity: 'High',
  severityColor: 'text-orange-400 bg-orange-400/10'
},
{
  id: 'poll-chemical',
  title: 'Chemical Waste',
  stat: '400+',
  statLabel: 'dead zones globally',
  description: 'Agricultural runoff, industrial discharge, and pharmaceutical waste create hypoxic dead zones where oxygen levels are too low to sustain marine life.',
  image: "https://images.unsplash.com/photo-1681988073002-773c513259a9",
  imageAlt: 'Industrial chemical discharge flowing into coastal waters creating visible pollution plume',
  severity: 'High',
  severityColor: 'text-orange-400 bg-orange-400/10'
},
{
  id: 'poll-acidification',
  title: 'Ocean Acidification',
  stat: '30%',
  statLabel: 'more acidic since 1750',
  description: 'Ocean pH has dropped from 8.2 to 8.1 — a 30% increase in acidity — threatening coral reefs, shellfish, and the base of the entire marine food web.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_140c8fe9d-1770723874169.png",
  imageAlt: 'Bleached white coral reef showing devastating effects of ocean acidification and warming temperatures',
  severity: 'Critical',
  severityColor: 'text-red-400 bg-red-400/10'
}];


export default function PollutionSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-xs font-700 tracking-widest uppercase text-red-400 block mb-3"
            style={{ fontWeight: 700 }}>
            
            Pollution Impact
          </span>
          <h2
            className="text-3xl lg:text-5xl font-800 text-foreground mb-4"
            style={{ fontWeight: 800 }}>
            
            Threats Our Oceans{' '}
            <span className="text-red-400">Face Today</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Understanding the scale and nature of ocean pollution is the first step toward effective conservation action.
          </p>
        </div>

        {/* Pollution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pollutionTypes?.map((item) =>
          <div key={item?.id} className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <AppImage
                src={item?.image}
                alt={item?.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span
                  className={`text-xs font-700 px-3 py-1.5 rounded-full uppercase tracking-wider ${item?.severityColor}`}
                  style={{ fontWeight: 700 }}>
                  
                    {item?.severity}
                  </span>
                </div>
              </div>
              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3
                  className="text-xl font-700 text-foreground"
                  style={{ fontWeight: 700 }}>
                  
                    {item?.title}
                  </h3>
                  <div className="text-right flex-shrink-0">
                    <div
                    className="text-2xl font-800 text-primary"
                    style={{ fontWeight: 800 }}>
                    
                      {item?.stat}
                    </div>
                    <div className="text-xs text-muted-foreground">{item?.statLabel}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item?.description}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}