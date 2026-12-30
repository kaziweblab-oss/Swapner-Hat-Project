import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ServiceItem {
  id: string;
  slug: string; // i18next-এ `t(\`services.${service.slug}\`)` হিসেবে ব্যবহৃত হবে
  icon: string;
}

interface ServicesState {
  services: ServiceItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ServicesState = {
  services: [
    { id: "1", slug: "home-courier", icon: "📦" },
    { id: "2", slug: "food-plan", icon: "🍱" },
    { id: "3", slug: "quick-market", icon: "🛒" },
    { id: "4", slug: "home-care", icon: "🏠" },
    { id: "5", slug: "event", icon: "🎉" },
    { id: "6", slug: "health-corner", icon: "❤️" },
    { id: "7", slug: "tech-zone", icon: "💻" },
    { id: "8", slug: "creative-design", icon: "🎨" },
    { id: "9", slug: "education-hub", icon: "📚" },
    { id: "10", slug: "beauty-decor", icon: "✨" },
    { id: "11", slug: "kids-world", icon: "👶" },
    { id: "12", slug: "transport", icon: "🚚" },
    { id: "13", slug: "dream-fulfillment", icon: "💳" },
    { id: "14", slug: "exchange", icon: "♻️" },
    { id: "15", slug: "property-rent", icon: "🏡" },
    { id: "16", slug: "agro-village", icon: "🌾" },
    { id: "17", slug: "legal-support", icon: "⚖️" },
    { id: "18", slug: "jobs-career", icon: "💼" },
  ],
  loading: false,
  error: null,
};

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    addService: (state, action: PayloadAction<ServiceItem>) => {
      state.services.push(action.payload);
    },
    removeService: (state, action: PayloadAction<string>) => {
      state.services = state.services.filter(
        (service) => service.id !== action.payload
      );
    },
  },
  extraReducers: (_builder) => {
    // ভবিষ্যতে ব্যাকএন্ড API থেকে ডেটা আনার জন্য createAsyncThunk যুক্ত হলে এখানে ব্যবহার করবেন:
    // builder
    //   .addCase(fetchServices.pending, (state) => {
    //     state.loading = true;
    //     state.error = null;
    //   })
    //   .addCase(fetchServices.fulfilled, (state, action) => {
    //     state.loading = false;
    //     state.services = action.payload;
    //   })
    //   .addCase(fetchServices.rejected, (state, action) => {
    //     state.loading = false;
    //     state.error = action.error.message || "Failed to load services";
    //   });
  },
});

export const { addService, removeService } = servicesSlice.actions;
export default servicesSlice.reducer;
