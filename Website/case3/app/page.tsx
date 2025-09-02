'use client';

import { useState, useEffect } from 'react';
import { Leaf, Droplets, Sun, Heart, Star, ChevronDown } from 'lucide-react';

const melonTypes = [
  {
    id: 1,
    name: 'Watermelon',
    description: 'Sweet, juicy, and refreshing summer fruit',
    color: 'from-green-400 to-red-400',
    image: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=400',
    benefits: ['92% water content', 'Rich in vitamins A & C', 'Natural electrolytes']
  },
  {
    id: 2,
    name: 'Cantaloupe',
    description: 'Orange flesh with sweet, musky aroma',
    color: 'from-orange-300 to-orange-500',
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400',
    benefits: ['High in beta-carotene', 'Supports immune system', 'Good source of potassium']
  },
  {
    id: 3,
    name: 'Papaya',
    description: 'Pale green skin with sweet, crisp flesh',
    color: 'from-green-200 to-green-400',
    image: 'https://images.pexels.com/photos/5946068/pexels-photo-5946068.jpeg',
    benefits: ['Low in calories', 'High water content', 'Rich in vitamin C']
  }
];

const nutritionFacts = [
  { icon: Droplets, label: 'Hydration', value: '90%+', color: 'text-blue-500' },
  { icon: Heart, label: 'Low Calories', value: '30-60', color: 'text-red-500' },
  { icon: Sun, label: 'Vitamin C', value: '25%', color: 'text-yellow-500' },
  { icon: Leaf, label: 'Natural', value: '100%', color: 'text-green-500' }
];

export default function Home() {
  const [selectedMelon, setSelectedMelon] = useState(melonTypes[0]);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-orange-400/20" />
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className={`text-center transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-green-600 via-orange-500 to-red-500 bg-clip-text text-transparent mb-6">
              Melons
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover the refreshing world of nature's sweetest hydration
            </p>
            <div className="animate-bounce">
              <ChevronDown className="w-8 h-8 mx-auto text-gray-500" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Why Choose Melons?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {nutritionFacts.map((fact, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <fact.icon className={`w-12 h-12 ${fact.color} mb-4 mx-auto`} />
                <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                  {fact.label}
                </h3>
                <p className={`text-3xl font-bold ${fact.color} text-center`}>
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Explore Melon Varieties
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {melonTypes.map((melon, index) => (
              <div
                key={melon.id}
                className={`group cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                  selectedMelon.id === melon.id ? 'scale-100' : ''
                } ${hoveredCard === melon.id ? 'z-10' : ''}`}
                onClick={() => setSelectedMelon(melon)}
                onMouseEnter={() => setHoveredCard(melon.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${melon.color} p-1 shadow-lg group-hover:shadow-2xl transition-all duration-500`}>
                  <div className="bg-white rounded-3xl p-6 h-full">
                    <div className="aspect-square overflow-hidden rounded-2xl mb-6">
                      <img
                        src={melon.image}
                        alt={melon.name}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {melon.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {melon.description}
                    </p>
                    <div className="space-y-2">
                      {melon.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-700">
                          <Star className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className={`h-2 bg-gradient-to-r ${selectedMelon.color} transition-all duration-500`} />
            <div className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-4xl font-bold text-gray-800">
                    {selectedMelon.name}
                  </h3>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    {selectedMelon.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {selectedMelon.benefits.map((benefit, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 rounded-xl p-4 text-center transform transition-all duration-300 hover:bg-gray-100 hover:scale-105"
                      >
                        <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-700">
                          {benefit}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-square overflow-hidden rounded-3xl shadow-xl">
                    <img
                      src={selectedMelon.image}
                      alt={selectedMelon.name}
                      className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                  <div className={`absolute -inset-4 bg-gradient-to-r ${selectedMelon.color} rounded-3xl opacity-20 -z-10 transition-all duration-500`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Melon Fun Facts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                fact: "Melons are 90% water",
                detail: "Making them perfect for hydration on hot summer days",
                icon: Droplets,
                color: "from-blue-400 to-cyan-400"
              },
              {
                fact: "Ancient Egyptian treasure",
                detail: "Melons were buried for the afterlife",
                icon: Star,
                color: "from-yellow-400 to-orange-400"
              },
              {
                fact: "Natural air freshener",
                detail: "Melon rinds can naturally freshen your refrigerator",
                icon: Leaf,
                color: "from-green-400 to-emerald-400"
              },
              {
                fact: "Heart healthy",
                detail: "Rich in potassium which supports cardiovascular health",
                icon: Heart,
                color: "from-red-400 to-pink-400"
              },
              {
                fact: "Skin benefits",
                detail: "High vitamin A content promotes healthy, glowing skin",
                icon: Sun,
                color: "from-amber-400 to-yellow-400"
              },
              {
                fact: "Natural energy boost",
                detail: "Natural sugars provide quick, healthy energy",
                icon: Star,
                color: "from-purple-400 to-indigo-400"
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.color} p-1 shadow-lg hover:shadow-2xl transform transition-all duration-500 hover:-translate-y-2 hover:rotate-1`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-white rounded-2xl p-6 h-full relative z-10">
                  <item.icon className="w-10 h-10 text-gray-700 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {item.fact}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-green-500 via-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Enjoy Fresh Melons?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Experience the natural sweetness and refreshing taste of premium melons
          </p>
          <button className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 hover:-translate-y-1">
            Discover More
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-orange-400 bg-clip-text text-transparent">
                Melons
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Your source for everything about nature's most refreshing fruits.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">About</li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">Varieties</li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">Nutrition</li>
                <li className="hover:text-white transition-colors duration-200 cursor-pointer">Recipes</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                  >
                    <Star className="w-5 h-5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Melons. Made with love for fruit enthusiasts.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}