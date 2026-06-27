import trendingPlant1 from '../assets/images/plants/trending-plant-1.png';
import trendingPlant2 from '../assets/images/plants/trending-plant-2.png';

import tempAglaonema from '../assets/images/plants/temp-aglaonema.png';
import tempCactus from '../assets/images/plants/temp-cactus.png';
import tempMonstera from '../assets/images/plants/temp-monstera.png';
import tempSansevieria from '../assets/images/plants/temp-sansevieria.png';
import tempAgave from '../assets/images/plants/temp-agave.png';

export const plants = {
  trending: [
    {
      id: 'trending-1',
      title: 'For Your Desks Decorations',
      desc: 'A lovely green foliage plant that makes a perfect decorative touch to any space, which has and easy to care for foliage.',
      price: 'Rs. 599/-',
      image: trendingPlant1
    },
    {
      id: 'trending-2',
      title: 'For Your Desks Decorations',
      desc: 'This pretty wide leaf succulent is easy to care for foliage, making it and ideal easy-care houseplant.',
      price: 'Rs. 399/-',
      image: trendingPlant2
    }
  ],
  topselling: [
    {
      id: 'top-1',
      name: 'Aglaonema plant',
      desc: 'Enhance your indoor aesthetics with this lush, pattern-variegated foliage plant that is extremely easy to maintain.',
      price: 'Rs. 300/-',
      image: tempAglaonema
    },
    {
      id: 'top-2',
      name: 'Plantain Lilies',
      desc: 'Beautiful, broad-leaved hostas that bring a cool, soothing touch of deep green shade directly to your favorite corners.',
      price: 'Rs. 380/-',
      image: trendingPlant1
    },
    {
      id: 'top-3',
      name: 'Cactus',
      desc: 'Add a touch of desert charm with this resilient potted column cactus that requires minimal watering and loves sunlight.',
      price: 'Rs. 290/-',
      image: tempCactus
    },
    {
      id: 'top-4',
      name: 'Swiss cheese Plant',
      desc: 'Elevate your space with this trendy tropical beauty, featuring gorgeous perforated leaves on an elegant wooden base stand.',
      price: 'Rs. 400/-',
      image: tempMonstera
    },
    {
      id: 'top-5',
      name: 'Sansevieria plant',
      desc: 'Breathe easier with this hardy snake plant, characterized by its sharp upright leaves that act as a natural air filter.',
      price: 'Rs. 350/-',
      image: tempSansevieria
    },
    {
      id: 'top-6',
      name: 'Agave plant',
      desc: 'A stunning architectural succulent featuring thick, sharp-pointed green rosettes that make a bold statement in any office.',
      price: 'Rs. 290/-',
      image: tempAgave
    }
  ]
};
