export interface Product {
  id: string;
  name: string;
  price: number;
  displayPrice: string;
  category: string;
  image: string;
  description: string;
  features: string[];
  isNew?: boolean;
}

export const products: Product[] = [
{
  id: '1',
  name: 'Studio Pro Wireless',
  price: 349,
  displayPrice: '$349',
  category: 'Audio',
  image:
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
  description:
  'Experience audio clarity like never before with our newest flagship headphones. Designed for the purist who demands studio-quality sound anywhere.',
  features: [
  'Active Noise Cancellation',
  '40-hour battery life',
  'Spatial Audio',
  'Lossless Audio via USB-C'],

  isNew: true
},
{
  id: '2',
  name: 'Watch Series X',
  price: 399,
  displayPrice: '$399',
  category: 'Wearables',
  image:
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
  description:
  'The ultimate companion for a healthy life. Advanced sensors, beautiful display, and all-day battery life.',
  features: [
  'Always-On Retina display',
  'Blood Oxygen app',
  'ECG app',
  'Water resistant 50 meters'],

  isNew: true
},
{
  id: '3',
  name: 'MacBook Air M3',
  price: 1299,
  displayPrice: '$1,299',
  category: 'Computing',
  image:
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?q=80&w=1000&auto=format&fit=crop',
  description:
  'Strikingly thin and fast. The most popular laptop in the world is now better than ever with the M3 chip.',
  features: [
  'M3 chip',
  '18-hour battery life',
  'Liquid Retina display',
  '1080p FaceTime HD camera']

},
{
  id: '4',
  name: 'HomePod Mini',
  price: 99,
  displayPrice: '$99',
  category: 'Home',
  image:
  'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?q=80&w=1000&auto=format&fit=crop',
  description:
  'Room-filling sound. Intelligent assistant. Controls your smart home. Private and secure.',
  features: [
  '360-degree audio',
  'Siri intelligence',
  'Smart home hub',
  'Intercom']

},
{
  id: '5',
  name: 'iPad Air',
  price: 599,
  displayPrice: '$599',
  category: 'Tablets',
  image:
  'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000&auto=format&fit=crop',
  description:
  'Serious performance in a thin and light design. With the M1 chip, 5G, and a stunning Liquid Retina display.',
  features: [
  '10.9-inch Liquid Retina display',
  'M1 chip',
  '12MP Ultra Wide front camera',
  'Works with Magic Keyboard']

},
{
  id: '6',
  name: 'Magic Keyboard',
  price: 149,
  displayPrice: '$149',
  category: 'Accessories',
  image:
  'https://images.unsplash.com/photo-1587829741301-dc798b91add1?q=80&w=1000&auto=format&fit=crop',
  description:
  'The perfect companion for your tablet. It features a great typing experience, a trackpad, and front and back protection.',
  features: [
  'Floating cantilever design',
  'Backlit keys',
  'Built-in trackpad',
  'USB-C port for pass-through charging']

},
{
  id: '7',
  name: 'iPhone 15 Pro',
  price: 999,
  displayPrice: '$999',
  category: 'Mobile',
  image:
  'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1000&auto=format&fit=crop',
  description:
  'The first iPhone with an aerospace-grade titanium design. A17 Pro chip. A customizable Action button. The most powerful iPhone camera system ever.',
  features: [
  'Titanium design',
  'A17 Pro chip',
  'Action button',
  'USB-C with USB 3 speeds'],

  isNew: true
},
{
  id: '8',
  name: 'AirPods Max',
  price: 549,
  displayPrice: '$549',
  category: 'Audio',
  image:
  'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=1000&auto=format&fit=crop',
  description:
  'A perfect balance of exhilarating high-fidelity audio and the effortless magic of AirPods. The ultimate personal listening experience.',
  features: [
  'High-fidelity audio',
  'Active Noise Cancellation',
  'Transparency mode',
  'Spatial Audio with dynamic head tracking']

}];