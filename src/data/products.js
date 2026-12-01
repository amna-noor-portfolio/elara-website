const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const products = [
  { id: 1, name: 'Tidal Vase', category: 'Ceramics', price: 148, image: u('photo-1578500494198-246f612d3b3d'), blurb: 'Hand-thrown stoneware with a matte reactive glaze.' },
  { id: 2, name: 'Halo Table Lamp', category: 'Lighting', price: 320, image: u('photo-1513506003901-1e6a229e2d15'), blurb: 'Spun brass base with a soft, diffused linen shade.' },
  { id: 3, name: 'Arc Lounge Chair', category: 'Furniture', price: 1180, image: u('photo-1503602642458-232111445657'), blurb: 'Solid ash frame and a deep, hand-stitched seat.' },
  { id: 4, name: 'Dune Bowl Set', category: 'Ceramics', price: 96, image: u('photo-1603006905003-be475563bc59'), blurb: 'Three nesting bowls glazed in warm sand tones.' },
  { id: 5, name: 'Linen Throw', category: 'Textiles', price: 128, image: u('photo-1524758631624-e2822e304c36'), blurb: 'Stonewashed European linen, woven for softness.' },
  { id: 6, name: 'Orbit Side Table', category: 'Furniture', price: 460, image: u('photo-1616486338812-3dadae4b4ace'), blurb: 'A turned walnut top on a slim powder-coated stem.' },
];
export default products;
