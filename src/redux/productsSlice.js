import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  // --- Tropicales ---
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Tropical",
    price: 27,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 2,
    name: "Palma Areca",
    category: "Tropical",
    price: 23,
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=300&q=80"
  },

  // --- Suculentas ---
  {
    id: 3,
    name: "Echeveria Elegans",
    category: "Suculenta",
    price: 15,
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 4,
    name: "Aloe Vera",
    category: "Suculenta",
    price: 18,
    image: "https://images.unsplash.com/photo-1465101178521-c1a9136a03d4?auto=format&fit=crop&w=300&q=80"
  },

  // --- De Sombra ---
  {
    id: 5,
    name: "Espatifilo (Peace Lily)",
    category: "Sombra",
    price: 21,
    image: "https://images.unsplash.com/photo-1524594154908-eddcd6fc51bb?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 6,
    name: "Helecho Boston",
    category: "Sombra",
    price: 19,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=300&q=80"
  }
];

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {}
});

export default productsSlice.reducer;

