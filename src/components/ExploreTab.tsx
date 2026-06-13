import { useState } from 'react';
import { 
  Search, MapPin, Star, DollarSign, Calendar, Compass, 
  HelpCircle, ChevronRight, TrendingUp, RefreshCw
} from 'lucide-react';

interface Attraction {
  city: string;
  name: string;
  rating: number;
  tags: string[];
  desc: string;
  cost: string;
  imageUrl: string;
}

export default function ExploreTab() {
  const [filterCity, setFilterCity] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Currency form states
  const [usdAmount, setUsdAmount] = useState('100');
  const [targetCurrency, setTargetCurrency] = useState('JPY');

  const exchangeRates: Record<string, number> = {
    JPY: 156.42,
    EUR: 0.93,
    IDR: 16340.00,
    GBP: 0.79,
  };

  const attractions: Attraction[] = [
    {
      city: 'Kyoto',
      name: 'Fushimi Inari-taisha Shrine',
      rating: 4.9,
      tags: ['Culture', 'Hiking', 'Spiritual'],
      desc: 'Wander under thousands of vibrant vermilion torii gates stretching along mount paths.',
      cost: 'Free Entry',
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&h=250&q=80',
    },
    {
      city: 'Kyoto',
      name: 'Arashiyama Bamboo Grove',
      rating: 4.8,
      tags: ['Nature', 'Scenic', 'Must-See'],
      desc: 'Stand amidst towering columns of stalks swaying under fresh breezes. Beat the crowd early.',
      cost: 'Free Entry',
      imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&h=250&q=80',
    },
    {
      city: 'Paris',
      name: 'Shakespeare and Company Bibliophile',
      rating: 4.7,
      tags: ['Literature', 'Cosy', 'Historic'],
      desc: 'The legendary bohemian english bookstore offering winding stacks and bench alcoves.',
      cost: 'Free Entry',
      imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&h=250&q=80',
    },
    {
      city: 'Amalfi',
      name: 'Villa Rufolo Gardens in Ravello',
      rating: 4.9,
      tags: ['Gardens', 'Ocean Views', 'Scenic'],
      desc: 'Incredible botanical terraces framing blue marine coordinates of the Salernitan Gulf.',
      cost: '$8.00',
      imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&h=250&q=80',
    },
    {
      city: 'Bali',
      name: 'Tegallalang Sacred Rice Terrace',
      rating: 4.6,
      tags: ['Farming', 'Scenic', 'Outdoors'],
      desc: 'Beautiful emerald stepped terraces utilizing ancient Subak cooperative irrigation methods.',
      cost: '$2.50',
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&h=250&q=80',
    }
  ];

  const handleConvert = () => {
    const parsed = parseFloat(usdAmount);
    if (!isNaN(parsed) && parsed >= 0) {
      const rate = exchangeRates[targetCurrency] || 1;
      return (parsed * rate).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return '0.00';
  };

  const filteredAttractions = attractions.filter(attr => {
    const matchesCity = filterCity === 'All' || attr.city === filterCity;
    const matchesQuery = attr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         attr.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         attr.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         attr.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCity && matchesQuery;
  });

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div>
          <h2 className="text-2xl font-display font-bold text-[#1A1A2E]" id="explore-title">
            City Explorer
          </h2>
          <p className="text-sm text-gray-400 font-light">
            Search custom local spots, browse seasonal event lists, and convert currency instantly
          </p>
        </div>
      </div>

      {/* Grid: Spot Search (left) & Currency tool (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Spot Search Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm space-y-4">
            
            {/* Search inputs and Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search spots, tags or cities..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-xs bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-medium"
                />
              </div>

              <div className="flex gap-1.5 flex-wrap">
                {['All', 'Kyoto', 'Paris', 'Amalfi', 'Bali'].map(city => (
                  <button
                    key={city}
                    onClick={() => setFilterCity(city)}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${filterCity === city ? 'bg-[#1A1A2E] text-white border-[#1A1A2E]' : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'}`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Attractions result grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredAttractions.map((attr, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={attr.imageUrl}
                      alt={attr.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-[#1A1A2E]/80 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-[#14B8A6]" />
                      <span>{attr.city}</span>
                    </span>
                    <span className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-[#1A1A2E] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>{attr.rating}</span>
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-[#1A1A2E] text-sm leading-snug">
                        {attr.name}
                      </h4>
                      <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                        {attr.desc}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                      <div className="flex gap-1">
                        {attr.tags.slice(0, 2).map((t, tIdx) => (
                          <span key={tIdx} className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="text-[10px] text-[#FF8E72] font-semibold font-mono">
                        {attr.cost}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredAttractions.length === 0 && (
              <div className="p-12 text-center text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                No local sights match your filtering. Search another keyword!
              </div>
            )}
          </div>
        </div>

        {/* Currency converter column (right) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-xs">
            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-[#14B8A6]" />
                <span>Pocket Exchange</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Instant offline currency rate targets</p>
            </div>

            <div className="space-y-4 py-4">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                  Base amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold">$</span>
                  <input
                    type="number"
                    value={usdAmount}
                    onChange={e => setUsdAmount(e.target.value)}
                    className="w-full pl-6 pr-4 py-2 border border-gray-100 rounded-lg text-xs bg-gray-50 focus:bg-white focus:outline-none focus:border-[#14B8A6] font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                    Target rate
                  </label>
                  <select
                    value={targetCurrency}
                    onChange={e => setTargetCurrency(e.target.value)}
                    className="w-full border border-gray-100 rounded-lg px-2 py-2 text-xs bg-gray-50 focus:bg-white focus:outline-none"
                  >
                    <option value="JPY">JPY ¥ (Japan)</option>
                    <option value="EUR">EUR € (Europe)</option>
                    <option value="IDR">IDR Rp (Indonesia)</option>
                    <option value="GBP">GBP £ (United Kingdom)</option>
                  </select>
                </div>

                <div className="bg-gray-50/50 p-2 border border-gray-100 rounded-lg flex flex-col justify-center text-right font-mono text-[11px] text-gray-400">
                  <span>Rate: {exchangeRates[targetCurrency] || 1}</span>
                </div>
              </div>

              {/* Conversion Result */}
              <div className="p-3 bg-[#1A1A2E] text-white rounded-lg flex justify-between items-center shadow-inner">
                <span className="text-[10px] uppercase font-bold text-[#14B8A6]">Converted:</span>
                <span className="font-mono font-bold text-sm">
                  {handleConvert()} <span className="text-xs font-semibold text-gray-300">{targetCurrency}</span>
                </span>
              </div>
            </div>

            <p className="text-[9px] text-gray-400 text-center italic">
              Rates updated offline June 2026. High precision calculations.
            </p>
          </div>

          {/* Event board card */}
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#FF8E72]" />
              <span>Seasonal Highlights</span>
            </h3>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex justify-between items-baseline gap-2 pb-2 border-b border-gray-50">
                <div>
                  <h5 className="font-bold text-[#1A1A2E]">Gion Matsuri Parade</h5>
                  <p className="text-[9px] text-[#14B8A6] font-semibold uppercase">Kyoto, Japan</p>
                </div>
                <span className="text-[10px] font-mono text-gray-400 flex-shrink-0">July 17</span>
              </div>

              <div className="flex justify-between items-baseline gap-2 pb-2">
                <div>
                  <h5 className="font-bold text-[#1A1A2E]">Ravello Music Concert</h5>
                  <p className="text-[9px] text-[#14B8A6] font-semibold uppercase">Amalfi Coast</p>
                </div>
                <span className="text-[10px] font-mono text-gray-400 flex-shrink-0">June 29</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
