
import { useEffect, useState } from "react";
import {
  Home, Search, MapPin, Heart, Menu, X, Sofa, Wrench, Users,
  Building2, User, LogOut, Plus, Minus, Trash2, ArrowRight,
  Star, ShieldCheck, CheckCircle2, Wallet, LayoutDashboard,
  KeyRound, Refrigerator, WashingMachine, AirVent, Sparkles,
  ChevronRight, Phone, Mail, CalendarDays, IndianRupee
} from "lucide-react";

const initialProperties = [
  { id: 1, title: "Modern 2 BHK Apartment", location: "Alpha 1, Greater Noida", type: "Apartment", price: 15000, beds: 2, rating: 4.8, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900", description: "Beautiful furnished apartment with spacious rooms, modular kitchen and excellent connectivity." },
  { id: 2, title: "Premium Boys PG", location: "Knowledge Park 3, Greater Noida", type: "PG", price: 7500, beds: 1, rating: 4.7, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900", description: "Comfortable PG accommodation with Wi-Fi, meals and housekeeping facilities." },
  { id: 3, title: "Cozy Studio Apartment", location: "Pari Chowk, Greater Noida", type: "Studio", price: 11000, beds: 1, rating: 4.9, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900", description: "A modern studio apartment perfect for students and working professionals." },
  { id: 4, title: "Spacious Family Flat", location: "Sector  Alpha 2, Greater Noida", type: "Apartment", price: 18000, beds: 3, rating: 4.6, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900", description: "Spacious family home with balcony, parking and nearby markets." },
  { id: 5, title: "Affordable Student PG", location: "Knowledge Park 2, Greater Noida", type: "PG", price: 6500, beds: 1, rating: 4.5, image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900", description: "Budget-friendly student accommodation near colleges and public transport." },
  { id: 6, title: "Premium Furnished Flat", location: "Sector  Beta, Greater Noida", type: "Apartment", price: 20000, beds: 2, rating: 4.9, image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900", description: "Fully furnished apartment with modern interiors and premium amenities." }
];

const appliances = [
  { id: 1, name: "Double Door Refrigerator", category: "Refrigerator", price: 599, image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800", description: "260L frost-free refrigerator" },
  { id: 2, name: "Front Load Washing Machine", category: "Washing Machine", price: 499, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800", description: "Fully automatic 7kg machine" },
  { id: 3, name: "Split Air Conditioner", category: "AC", price: 999, image: "https://images.unsplash.com/photo-1631545806609-3c3c7c1e3d14?w=800", description: "1.5 ton inverter AC" },
  { id: 4, name: "Microwave Oven", category: "Kitchen", price: 299, image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800", description: "20L convection microwave" }
];

const services = [
  { id: 1, name: "Home Cleaning", category: "Cleaning", price: 499, rating: 4.8, icon: Sparkles, description: "Professional home cleaning and deep cleaning." },
  { id: 2, name: "Cook", category: "Cook", price: 3000, rating: 4.7, icon: Users, description: "Experienced home cooks for daily meals." },
  { id: 3, name: "Maid", category: "Maid", price: 2500, rating: 4.6, icon: Home, description: "Reliable daily household assistance." },
  { id: 4, name: "Electrician", category: "Repair", price: 299, rating: 4.8, icon: Wrench, description: "Electrical repairs and installations." },
  { id: 5, name: "Plumber", category: "Repair", price: 299, rating: 4.7, icon: Wrench, description: "Professional plumbing and maintenance." },
  { id: 6, name: "AC Service", category: "Repair", price: 599, rating: 4.9, icon: AirVent, description: "AC inspection, cleaning and servicing." }
];

const readStore = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [properties, setProperties] = useState(() => readStore("dwello-properties", initialProperties));
  const [favorites, setFavorites] = useState(() => readStore("dwello-favorites", []));
  const [bookings, setBookings] = useState(() => readStore("dwello-bookings", []));
  const [expenses, setExpenses] = useState(() => readStore("dwello-expenses", []));
  const [requests, setRequests] = useState(() => readStore("dwello-requests", []));
  const [user, setUser] = useState(() => readStore("dwello-user", null));
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "", paidBy: "Me", split: "3" });
  const [listingForm, setListingForm] = useState({ title: "", location: "", price: "", type: "Apartment", image: "" });

  useEffect(() => localStorage.setItem("dwello-properties", JSON.stringify(properties)), [properties]);
  useEffect(() => localStorage.setItem("dwello-favorites", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("dwello-bookings", JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem("dwello-expenses", JSON.stringify(expenses)), [expenses]);
  useEffect(() => localStorage.setItem("dwello-requests", JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem("dwello-user", JSON.stringify(user)), [user]);

  const notify = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 2800);
  };

  const navigate = (next) => {
    setPage(next);

    if (next !== "property-detail") {
      setSelected(null);
    }

    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const bookItem = (item, kind) => {
    if (!user) {
      setAuthMode("login");
      navigate("auth");
      notify("Please log in to continue");
      return;
    }

    setBookings(old => [
      {
        id: Date.now(),
        title: item.title || item.name,
        kind,
        date: new Date().toLocaleDateString(),
        status: "Pending"
      },
      ...old
    ]);

    notify("Your request has been submitted!");
  };

  const handleAuth = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") || "Dwello User";
    const email = data.get("email");

    setUser({ name, email });
    notify("Welcome to Dwello!");
    navigate("dashboard");
  };

  const addExpense = (e) => {
    e.preventDefault();

    if (!expenseForm.title || Number(expenseForm.amount) <= 0) {
      return notify("Enter valid expense details");
    }

    setExpenses(old => [
      ...old,
      {
        ...expenseForm,
        id: Date.now(),
        amount: Number(expenseForm.amount)
      }
    ]);

    setExpenseForm({ title: "", amount: "", paidBy: "Me", split: "3" });
    notify("Expense added successfully");
  };

  const addListing = (e) => {
    e.preventDefault();

    if (!listingForm.title || !listingForm.location || !listingForm.price) {
      return notify("Please fill all required fields");
    }

    setProperties(old => [
      {
        ...listingForm,
        id: Date.now(),
        price: Number(listingForm.price),
        beds: 1,
        rating: 5,
        image: listingForm.image || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
        description: "New listing added through the Dwello partner portal."
      },
      ...old
    ]);

    setListingForm({ title: "", location: "", price: "", type: "Apartment", image: "" });
    notify("Your listing has been published!");
    navigate("dashboard");
  };

  const filteredProperties = properties.filter(p => {
    const matchesSearch = `${p.title} ${p.location}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filter === "All" || p.type === filter;
    return matchesSearch && matchesType;
  });

  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

  const toggleFavorite = (id) => {
    setFavorites(old =>
      old.includes(id) ? old.filter(item => item !== id) : [...old, id]
    );
    notify(favorites.includes(id) ? "Removed from saved homes" : "Added to saved homes");
  };

  const navItems = [
    ["Home", "home", Home],
    ["Homes & PGs", "properties", Building2],
    ["Appliances", "appliances", Sofa],
    ["Services", "services", Wrench],
    ["Split bills", "bills", Wallet]
  ];

  const Button = ({ children, onClick, variant = "primary", className = "", type = "button" }) => (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
        variant === "primary"
          ? "bg-indigo-600 text-white hover:bg-indigo-700"
          : variant === "outline"
          ? "border border-gray-200 bg-white text-gray-700 hover:border-indigo-300 hover:text-indigo-600"
          : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
      } ${className}`}
    >
      {children}
    </button>
  );

  const SectionTitle = ({ eyebrow, title, subtitle }) => (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">{subtitle}</p>}
    </div>
  );

  const PropertyCard = ({ item }) => (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-700">{item.type}</span>
        <button onClick={() => toggleFavorite(item.id)} className="absolute right-4 top-4 rounded-full bg-white p-2 shadow" aria-label="Toggle favourite">
          <Heart size={19} className={favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-500"} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-gray-900">{item.title}</h3>
          <span className="flex items-center gap-1 text-sm font-semibold">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />{item.rating}
          </span>
        </div>
        <p className="mt-2 flex items-center gap-1 text-sm text-gray-500"><MapPin size={14} />{item.location}</p>
        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <p className="text-xl font-extrabold text-indigo-600">
            ₹{Number(item.price).toLocaleString("en-IN")}
            <span className="text-xs font-medium text-gray-400">/month</span>
          </p>
          <Button onClick={() => { setSelected(item); navigate("property-detail"); }} className="px-4 py-2">
            Details <ChevronRight className="ml-1 inline" size={15} />
          </Button>
        </div>
      </div>
    </article>
  );

  const ApplianceCard = ({ item }) => (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{item.category}</p>
        <h3 className="mt-2 font-bold">{item.name}</h3>
        <p className="mt-1 text-sm text-gray-500">{item.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-xl font-extrabold text-indigo-600">
            ₹{item.price}<span className="text-xs font-normal text-gray-400">/month</span>
          </p>
          <Button onClick={() => bookItem(item, "Appliance rental")}>Rent now</Button>
        </div>
      </div>
    </article>
  );

  const ServiceCard = ({ item }) => {
    const Icon = item.icon;

    return (
      <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
          <Icon size={24} />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <h3 className="font-bold">{item.name}</h3>
          <span className="flex items-center gap-1 text-sm">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />{item.rating}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-gray-500">{item.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <p className="font-extrabold text-indigo-600">From ₹{item.price}</p>
          <Button onClick={() => bookItem(item, "Service booking")}>Book now</Button>
        </div>
      </article>
    );
  };

  const HomePage = () => (
    <>
      <section className="overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-green-500" /> YOUR NEW CITY, MADE EASIER
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
              Moving to a new city?<span className="block text-indigo-600">We've got you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
              Find your perfect home, rent everyday essentials, book trusted local services and manage shared expenses — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => navigate("properties")}>Explore homes <ArrowRight className="ml-2 inline" size={17} /></Button>
              <Button variant="outline" onClick={() => navigate("services")}>Explore services</Button>
            </div>
            <div className="mt-10 flex gap-10">
              <div><p className="text-2xl font-extrabold">500+</p><p className="mt-1 text-xs text-gray-500">Rental options</p></div>
              <div><p className="text-2xl font-extrabold">100+</p><p className="mt-1 text-xs text-gray-500">Local providers</p></div>
              <div><p className="text-2xl font-extrabold">6</p><p className="mt-1 text-xs text-gray-500">Living modules</p></div>
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200" alt="Modern home" className="h-[360px] w-full rounded-3xl object-cover shadow-2xl sm:h-[460px]" />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
              <ShieldCheck className="text-green-600" size={32} />
              <div><p className="font-bold">Find with confidence</p><p className="text-xs text-gray-500">Your urban living companion</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-1 max-w-6xl px-5">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xl">
          <div className="mb-4 flex flex-wrap gap-2">
            {["All", "Apartment", "PG", "Studio"].map(t => (
              <button key={t} onClick={() => { setFilter(t); navigate("properties"); }} className={`rounded-full px-4 py-2 text-xs font-semibold ${filter === t ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"}`}>{t}</button>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
              <MapPin className="text-indigo-600" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search location, sector or area..." className="w-full text-sm" />
            </div>
            <Button onClick={() => navigate("properties")}><Search className="mr-2 inline" size={17} /> Search homes</Button>
          </div>
          <p className="mt-3 text-xs text-gray-400">Popular: Greater Noida · Knowledge Park · Pari Chowk · Alpha 1</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionTitle eyebrow="Everything you need" title="One platform. Every essential." subtitle="From finding a place to settling into your new home, Dwello makes the entire journey simpler." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Home, "Find a home", "Flats, rooms and PGs", "properties", "bg-indigo-50 text-indigo-600"],
            [Sofa, "Rent appliances", "Furniture and electronics", "appliances", "bg-purple-50 text-purple-600"],
            [Wrench, "Local services", "Maid, cook and repairs", "services", "bg-orange-50 text-orange-600"],
            [Users, "Split bills", "Share expenses easily", "bills", "bg-emerald-50 text-emerald-600"]
          ].map(([Icon, title, desc, target, color]) => (
            <button key={target} onClick={() => navigate(target)} className="rounded-2xl border border-gray-100 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}><Icon size={27} /></div>
              <h3 className="mt-5 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-gray-500">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">Explore <ArrowRight size={15} /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Find your space" title="Homes you'll love" subtitle="Explore rental options in Greater Noida." />
            <button onClick={() => navigate("properties")} className="mb-8 text-sm font-bold text-indigo-600">View all properties →</button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.slice(0, 3).map(item => <PropertyCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl bg-indigo-600 p-8 text-white md:grid-cols-2 md:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Move in. Set up. Relax.</p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Your home essentials, without the big upfront cost.</h2>
            <p className="mt-4 leading-7 text-indigo-100">Rent refrigerators, washing machines and air conditioners for as long as you need them.</p>
            <button onClick={() => navigate("appliances")} className="mt-7 rounded-xl bg-white px-5 py-3 font-bold text-indigo-700">Explore appliances →</button>
          </div>
          <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000" alt="Modern kitchen" className="h-64 w-full rounded-2xl object-cover md:h-80" />
        </div>
      </section>

      <section className="bg-orange-50/60 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:px-8">
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1000" alt="Home cleaning" className="h-72 w-full rounded-3xl object-cover" />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">Local help, made easy</p>
            <h2 className="mt-3 text-3xl font-extrabold">Get the right help for your home.</h2>
            <p className="mt-4 leading-7 text-gray-600">Find local professionals for everyday needs. Book a cook, maid, cleaner, electrician or plumber.</p>
            <button onClick={() => navigate("services")} className="mt-7 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white">Find local services →</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-700 to-purple-700 px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-extrabold">Make your next move a better one.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100">Your new city is waiting. Let Dwello take care of the essentials.</p>
          <Button onClick={() => navigate("auth")} variant="outline" className="mt-7">Get started <ArrowRight className="ml-2 inline" size={16} /></Button>
        </div>
      </section>
    </>
  );

  const PropertiesPage = () => (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionTitle eyebrow="Homes & PGs" title="Find your next home" subtitle="Browse rental homes and PG accommodation around Greater Noida." />
      <div className="mb-8 grid gap-3 rounded-2xl border border-gray-100 bg-white p-4 md:grid-cols-3">
        <div className="flex items-center gap-2 rounded-xl border px-3">
          <Search size={17} className="text-gray-400" />
          <input className="w-full py-3 text-sm" placeholder="Search by location or name" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="rounded-xl border px-3 py-3 text-sm" value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option><option>Apartment</option><option>PG</option><option>Studio</option>
        </select>
        <div className="flex items-center gap-2 text-sm text-gray-500"><MapPin size={17} /> Greater Noida, Uttar Pradesh</div>
      </div>
      <p className="mb-5 text-sm text-gray-500">{filteredProperties.length} properties found</p>
      {filteredProperties.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map(item => <PropertyCard key={item.id} item={item} />)}
        </div>
      ) : (
        <Empty title="No properties found" text="Try changing your search or filters." />
      )}
    </main>
  );

  const PropertyDetailPage = () => selected ? (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <button onClick={() => navigate("properties")} className="mb-6 text-sm font-semibold text-indigo-600">← Back to properties</button>
      <div className="grid gap-8 md:grid-cols-2">
        <img src={selected.image} alt={selected.title} className="h-80 w-full rounded-3xl object-cover" />
        <div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">{selected.type}</span>
          <h1 className="mt-4 text-3xl font-extrabold">{selected.title}</h1>
          <p className="mt-3 flex items-center gap-2 text-gray-500"><MapPin size={17} />{selected.location}</p>
          <p className="mt-6 text-3xl font-extrabold text-indigo-600">
            ₹{Number(selected.price).toLocaleString("en-IN")}<span className="text-sm font-normal text-gray-400"> / month</span>
          </p>
          <p className="mt-5 leading-7 text-gray-600">{selected.description}</p>
          <div className="mt-6 flex gap-5 text-sm text-gray-600"><span>⭐ {selected.rating} rating</span><span>🏠 {selected.beds} bedroom(s)</span></div>
          <Button onClick={() => bookItem(selected, "Property visit")} className="mt-8 w-full sm:w-auto">
            Request a visit <CalendarDays className="ml-2 inline" size={17} />
          </Button>
        </div>
      </div>
    </main>
  ) : (
    <Empty title="No property selected" text="Choose a property to view its details." />
  );

  const AppliancesPage = () => (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionTitle eyebrow="Appliance rentals" title="Set up your home, affordably." subtitle="Rent essential appliances with flexible monthly plans. Prices shown are sample demo rates." />
      <div className="mb-8 grid gap-4 rounded-2xl bg-indigo-50 p-6 sm:grid-cols-3">
        <div><Refrigerator className="text-indigo-600" /><p className="mt-3 font-bold">No heavy investment</p><p className="mt-1 text-xs text-gray-500">Pay monthly instead of buying.</p></div>
        <div><ShieldCheck className="text-indigo-600" /><p className="mt-3 font-bold">Convenient rental</p><p className="mt-1 text-xs text-gray-500">Request appliances from one place.</p></div>
        <div><CheckCircle2 className="text-indigo-600" /><p className="mt-3 font-bold">Simple process</p><p className="mt-1 text-xs text-gray-500">Submit a request in a few clicks.</p></div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {appliances.map(item => <ApplianceCard key={item.id} item={item} />)}
      </div>
    </main>
  );

  const ServicesPage = () => (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionTitle eyebrow="Local services" title="A little help goes a long way." subtitle="Find local professionals for your everyday household needs." />
      <div className="mb-8 flex flex-wrap gap-3">
        {["Verified providers", "Easy booking requests", "Convenient services"].map(x => (
          <span key={x} className="rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
            <CheckCircle2 className="mr-1 inline" size={14} />{x}
          </span>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(item => <ServiceCard key={item.id} item={item} />)}
      </div>
    </main>
  );

  const BillsPage = () => (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <SectionTitle eyebrow="Shared expenses" title="Split bills, not friendships." subtitle="Add household expenses and see how much everyone contributes. This demo uses an equal split." />
      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={addExpense} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold">Add an expense</h3>
          <label className="mt-5 block text-sm font-semibold">Expense name</label>
          <input required value={expenseForm.title} onChange={e => setExpenseForm({ ...expenseForm, title: e.target.value })} placeholder="e.g. Electricity bill" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          <label className="mt-4 block text-sm font-semibold">Amount (₹)</label>
          <input required min="1" type="number" value={expenseForm.amount} onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })} placeholder="Enter amount" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          <label className="mt-4 block text-sm font-semibold">Paid by</label>
          <select value={expenseForm.paidBy} onChange={e => setExpenseForm({ ...expenseForm, paidBy: e.target.value })} className="mt-2 w-full rounded-xl border px-4 py-3 text-sm">
            <option>Me</option><option>Roommate 1</option><option>Roommate 2</option><option>Roommate 3</option>
          </select>
          <label className="mt-4 block text-sm font-semibold">Split between</label>
          <select value={expenseForm.split} onChange={e => setExpenseForm({ ...expenseForm, split: e.target.value })} className="mt-2 w-full rounded-xl border px-4 py-3 text-sm">
            <option value="2">2 people</option><option value="3">3 people</option><option value="4">4 people</option>
          </select>
          <Button type="submit" className="mt-6 w-full"><Plus className="mr-2 inline" size={17} />Add expense</Button>
        </form>

        <div className="rounded-2xl bg-indigo-600 p-6 text-white">
          <p className="text-sm text-indigo-100">Total household expenses</p>
          <p className="mt-2 text-4xl font-extrabold">₹{totalExpenses.toLocaleString("en-IN")}</p>
          <div className="mt-6 rounded-xl bg-white/10 p-4">
            <p className="text-sm text-indigo-100">Average contribution per person</p>
            <p className="mt-2 text-2xl font-bold">
              ₹{Math.round(expenses.reduce((sum, item) => sum + item.amount / Number(item.split), 0)).toLocaleString("en-IN")}
            </p>
          </div>
          <p className="mt-5 text-xs leading-5 text-indigo-100">Demo calculation: each expense is divided equally among the selected number of people. It does not process payments.</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6">
        <div className="flex items-center justify-between"><h3 className="font-bold">Expense history</h3><span className="text-xs text-gray-400">{expenses.length} records</span></div>
        {expenses.length ? (
          <div className="mt-4 divide-y">
            {expenses.map(item => (
              <div key={item.id} className="flex items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-gray-500">Paid by {item.paidBy} · Split between {item.split}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-bold">₹{Number(item.amount).toLocaleString("en-IN")}</p>
                  <button onClick={() => setExpenses(old => old.filter(x => x.id !== item.id))} className="text-red-500"><Trash2 size={17} /></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Empty title="No expenses yet" text="Add your first shared household expense." />
        )}
      </div>
    </main>
  );

  const AuthPage = () => (
    <main className="mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">Welcome to Dwello</p>
        <h1 className="mt-4 text-4xl font-extrabold">Your new city starts here.</h1>
        <p className="mt-4 leading-7 text-gray-500">Sign in or create an account to manage your home, bookings and shared expenses.</p>
        <div className="mt-8 space-y-4 text-sm text-gray-600">
          <p><ShieldCheck className="mr-2 inline text-indigo-600" />Manage your rental requests</p>
          <p><Heart className="mr-2 inline text-indigo-600" />Save your favourite properties</p>
          <p><Wallet className="mr-2 inline text-indigo-600" />Track household expenses</p>
        </div>
      </div>
      <form onSubmit={handleAuth} className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl">
        <div className="flex gap-2 rounded-xl bg-gray-100 p-1">
          <button type="button" onClick={() => setAuthMode("login")} className={`flex-1 rounded-lg py-2 text-sm font-bold ${authMode === "login" ? "bg-white text-indigo-600 shadow" : "text-gray-500"}`}>Login</button>
          <button type="button" onClick={() => setAuthMode("register")} className={`flex-1 rounded-lg py-2 text-sm font-bold ${authMode === "register" ? "bg-white text-indigo-600 shadow" : "text-gray-500"}`}>Register</button>
        </div>
        <h2 className="mt-7 text-2xl font-extrabold">{authMode === "login" ? "Welcome back!" : "Create your account"}</h2>
        {authMode === "register" && (
          <>
            <label className="mt-5 block text-sm font-semibold">Full name</label>
            <input name="name" required placeholder="Your name" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </>
        )}
        <label className="mt-5 block text-sm font-semibold">Email address</label>
        <input name="email" type="email" required placeholder="you@example.com" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
        <label className="mt-5 block text-sm font-semibold">Password</label>
        <input name="password" type="password" required minLength="4" placeholder="Enter password" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
        <Button type="submit" className="mt-7 w-full">
          {authMode === "login" ? "Login to Dwello" : "Create account"} <ArrowRight className="ml-2 inline" size={17} />
        </Button>
        <p className="mt-4 text-center text-xs text-gray-400">Demo authentication only. No real account or password verification.</p>
      </form>
    </main>
  );

  // Updated Day 2 Dashboard
  const DashboardPage = () => {
    const savedProperties = properties.filter(p => favorites.includes(p.id));
    const pendingBookings = bookings.filter(item => (item.status || "Pending") === "Pending").length;

    const recentActivity = [
      ...bookings.map(item => ({
        id: `booking-${item.id}`,
        title: item.title,
        description: `${item.kind} · ${item.date}`,
        type: "booking",
        timestamp: Number(item.id) || 0
      })),
      ...expenses.map(item => ({
        id: `expense-${item.id}`,
        title: item.title,
        description: `Expense added · Paid by ${item.paidBy}`,
        type: "expense",
        timestamp: Number(item.id) || 0
      }))
    ]
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);

    const dashboardStats = [
      {
        label: "Saved properties",
        value: favorites.length,
        icon: Heart,
        color: "bg-pink-50 text-pink-600"
      },
      {
        label: "Total bookings",
        value: bookings.length,
        icon: CalendarDays,
        color: "bg-indigo-50 text-indigo-600"
      },
      {
        label: "Pending requests",
        value: pendingBookings,
        icon: Wallet,
        color: "bg-amber-50 text-amber-600"
      },
      {
        label: "Household expenses",
        value: `₹${totalExpenses.toLocaleString("en-IN")}`,
        icon: IndianRupee,
        color: "bg-emerald-50 text-emerald-600"
      }
    ];

    return (
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-700 p-7 text-white shadow-lg sm:p-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">Your Dwello dashboard</p>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Welcome back, {user?.name?.split(" ")[0] || "there"}!
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100">
                Keep track of your home search, bookings and shared household expenses — all from one place.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => navigate("properties")} className="bg-white !text-indigo-700 hover:!bg-indigo-50">
                  Explore homes <ArrowRight className="ml-2 inline" size={16} />
                </Button>
                <Button onClick={() => navigate("bills")} variant="outline" className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20">
                  Split a bill
                </Button>
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur sm:min-w-[245px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl font-extrabold">
                {(user?.name || "D").charAt(0).toUpperCase()}
              </div>
              <p className="mt-4 font-bold">{user?.name || "Dwello User"}</p>
              <p className="mt-1 break-all text-sm text-indigo-100">{user?.email || "Welcome to Dwello"}</p>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                <span className="h-2 w-2 rounded-full bg-emerald-300" /> Account active
              </span>
            </div>
          </div>
        </section>

        <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                <Icon size={21} />
              </div>
              <p className="mt-4 text-sm font-medium text-gray-500">{label}</p>
              <p className="mt-1 text-2xl font-extrabold text-gray-900">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-9 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">Booking history</h2>
                <p className="mt-1 text-sm text-gray-500">Your property visits, rentals and service requests.</p>
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                {bookings.length} {bookings.length === 1 ? "request" : "requests"}
              </span>
            </div>

            {bookings.length ? (
              <div className="mt-5 space-y-3">
                {bookings.slice(0, 5).map(item => (
                  <div key={item.id} className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <CalendarDays size={19} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-bold text-gray-900">{item.title}</p>
                        <p className="mt-1 text-xs text-gray-500">{item.kind} · {item.date}</p>
                      </div>
                    </div>
                    <span className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                      item.status === "Completed"
                        ? "bg-green-50 text-green-700"
                        : item.status === "Cancelled"
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {item.status || "Pending"}
                    </span>
                  </div>
                ))}
                {bookings.length > 5 && (
                  <p className="pt-1 text-center text-xs text-gray-400">
                    Showing 5 of {bookings.length} booking requests
                  </p>
                )}
              </div>
            ) : (
              <Empty title="No bookings yet" text="Your property visits, appliance rentals and service requests will appear here." />
            )}
            <button onClick={() => navigate("properties")} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800">
              Explore homes <ArrowRight size={16} />
            </button>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-gray-900">Quick actions</h2>
            <p className="mt-1 text-sm text-gray-500">Jump back into Dwello.</p>
            <div className="mt-5 space-y-3">
              {[
                [Building2, "Find a home", "properties"],
                [Sofa, "Rent an appliance", "appliances"],
                [Wrench, "Book a service", "services"],
                [Wallet, "Manage shared bills", "bills"],
                [Plus, "List a property", "provider"]
              ].map(([Icon, label, target]) => (
                <button key={target} onClick={() => navigate(target)} className="flex w-full items-center gap-3 rounded-xl border border-gray-100 p-3 text-left transition hover:border-indigo-200 hover:bg-indigo-50">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Icon size={18} />
                  </span>
                  <span className="flex-1 text-sm font-semibold text-gray-700">{label}</span>
                  <ChevronRight size={17} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">Saved homes</h2>
                <p className="mt-1 text-sm text-gray-500">Properties you have added to favourites.</p>
              </div>
              <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-pink-600">{savedProperties.length} saved</span>
            </div>

            {savedProperties.length ? (
              <div className="mt-5 space-y-4">
                {savedProperties.slice(0, 4).map(property => (
                  <div key={property.id} className="flex items-center gap-3">
                    <button onClick={() => { setSelected(property); navigate("property-detail"); }} className="h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                      <img src={property.image} alt={property.title} className="h-full w-full object-cover transition hover:scale-105" />
                    </button>
                    <button onClick={() => { setSelected(property); navigate("property-detail"); }} className="min-w-0 flex-1 text-left">
                      <p className="truncate text-sm font-bold text-gray-900 hover:text-indigo-600">{property.title}</p>
                      <p className="mt-1 truncate text-xs text-gray-500">{property.location}</p>
                      <p className="mt-1 text-sm font-extrabold text-indigo-600">
                        ₹{Number(property.price).toLocaleString("en-IN")}<span className="font-normal text-gray-400">/month</span>
                      </p>
                    </button>
                    <button onClick={() => toggleFavorite(property.id)} aria-label="Remove saved property" className="rounded-lg p-2 text-pink-500 transition hover:bg-pink-50">
                      <Heart size={18} className="fill-current" />
                    </button>
                  </div>
                ))}
                {savedProperties.length > 4 && (
                  <button onClick={() => navigate("properties")} className="pt-1 text-sm font-bold text-indigo-600">
                    View all saved homes →
                  </button>
                )}
              </div>
            ) : (
              <Empty title="No saved homes" text="Tap the heart icon on a property to keep it here for later." />
            )}
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">Recent activity</h2>
                <p className="mt-1 text-sm text-gray-500">Your latest actions on Dwello.</p>
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Latest 5</span>
            </div>

            {recentActivity.length ? (
              <div className="mt-5 space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      activity.type === "booking" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
                    }`}>
                      {activity.type === "booking" ? <CalendarDays size={17} /> : <Wallet size={17} />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-800">{activity.title}</p>
                      <p className="mt-1 text-xs text-gray-500">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty title="Nothing to show yet" text="Your bookings and expenses will appear here as you use Dwello." />
            )}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900">Household expense snapshot</h2>
              <p className="mt-1 text-sm text-gray-500">A quick look at the expenses you are tracking.</p>
            </div>
            <Button onClick={() => navigate("bills")}>Open bill splitter <ArrowRight className="ml-2 inline" size={16} /></Button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs font-medium text-gray-500">Total expenses</p>
              <p className="mt-2 text-xl font-extrabold text-gray-900">₹{totalExpenses.toLocaleString("en-IN")}</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs font-medium text-gray-500">Expense records</p>
              <p className="mt-2 text-xl font-extrabold text-gray-900">{expenses.length}</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs font-medium text-gray-500">Average per record</p>
              <p className="mt-2 text-xl font-extrabold text-gray-900">
                ₹{expenses.length ? Math.round(totalExpenses / expenses.length).toLocaleString("en-IN") : "0"}
              </p>
            </div>
          </div>
        </section>
      </main>
    );
  };

  const ProviderPage = () => (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <SectionTitle eyebrow="Partner portal" title="List your property on Dwello" subtitle="Property owners and providers can add a demo listing here. Listings are saved in this browser." />
      <form onSubmit={addListing} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold">Property title *</label>
            <input required value={listingForm.title} onChange={e => setListingForm({ ...listingForm, title: e.target.value })} placeholder="e.g. 2 BHK furnished flat" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-semibold">Location *</label>
            <input required value={listingForm.location} onChange={e => setListingForm({ ...listingForm, location: e.target.value })} placeholder="e.g. Alpha 1, Greater Noida" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-semibold">Monthly rent (₹) *</label>
            <input required type="number" min="1" value={listingForm.price} onChange={e => setListingForm({ ...listingForm, price: e.target.value })} placeholder="15000" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-semibold">Property type</label>
            <select value={listingForm.type} onChange={e => setListingForm({ ...listingForm, type: e.target.value })} className="mt-2 w-full rounded-xl border px-4 py-3 text-sm">
              <option>Apartment</option><option>PG</option><option>Studio</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-semibold">Image URL (optional)</label>
            <input value={listingForm.image} onChange={e => setListingForm({ ...listingForm, image: e.target.value })} placeholder="https://example.com/property.jpg" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
        </div>
        <Button type="submit" className="mt-6"><Plus className="mr-2 inline" size={17} />Publish listing</Button>
      </form>
      <div className="mt-8 rounded-2xl bg-indigo-50 p-6">
        <h3 className="font-bold text-indigo-900">Partner benefits</h3>
        <p className="mt-2 text-sm leading-6 text-indigo-800">Showcase your property to people looking for accommodation in Greater Noida. This is a frontend demo portal; real provider verification and listing moderation will be implemented with the backend.</p>
      </div>
    </main>
  );

  function Empty({ title, text }) {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
          <Search size={21} />
        </div>
        <h3 className="mt-4 font-bold">{title}</h3>
        <p className="mt-2 text-sm text-gray-500">{text}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <button onClick={() => navigate("home")} className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><Home size={22} /></span>
            <span className="text-2xl font-extrabold tracking-tight">dwello<span className="text-indigo-600">.</span></span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map(([label, target]) => (
              <button key={target} onClick={() => navigate(target)} className={`text-sm font-semibold transition hover:text-indigo-600 ${page === target ? "text-indigo-600" : "text-gray-600"}`}>
                {label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button onClick={() => navigate("provider")} className="text-sm font-semibold text-gray-600 hover:text-indigo-600">List your property</button>
            {user ? (
              <>
                <button onClick={() => navigate("dashboard")} className="flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-bold text-indigo-700">
                  <User size={16} />{user.name.split(" ")[0]}
                </button>
                <button onClick={() => { setUser(null); navigate("home"); notify("Logged out"); }} aria-label="Log out" className="rounded-xl p-2 text-gray-500 hover:bg-gray-100">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <button onClick={() => { setAuthMode("login"); navigate("auth"); }} className="text-sm font-semibold text-gray-600">Login</button>
                <Button onClick={() => { setAuthMode("register"); navigate("auth"); }}>Get started</Button>
              </>
            )}
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 lg:hidden">
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t bg-white px-5 py-4 lg:hidden">
            {navItems.map(([label, target]) => (
              <button key={target} onClick={() => navigate(target)} className="block w-full border-b py-3 text-left text-sm font-semibold">{label}</button>
            ))}
            <button onClick={() => navigate("provider")} className="block w-full py-3 text-left text-sm font-semibold">List your property</button>
            <button onClick={() => navigate(user ? "dashboard" : "auth")} className="mt-2 w-full rounded-xl bg-indigo-600 py-3 font-bold text-white">
              {user ? "My dashboard" : "Login / Register"}
            </button>
          </div>
        )}
      </header>

      {page === "home" && <HomePage />}
      {page === "properties" && <PropertiesPage />}
      {page === "property-detail" && <PropertyDetailPage />}
      {page === "appliances" && <AppliancesPage />}
      {page === "services" && <ServicesPage />}
      {page === "bills" && <BillsPage />}
      {page === "auth" && <AuthPage />}
      {page === "dashboard" && (user ? <DashboardPage /> : <AuthPage />)}
      {page === "provider" && <ProviderPage />}

      <footer className="bg-gray-950 px-5 py-12 text-gray-300">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <button onClick={() => navigate("home")} className="text-2xl font-extrabold text-white">dwello<span className="text-indigo-400">.</span></button>
            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">Making urban living simpler, one move at a time.</p>
          </div>
          <div>
            <h3 className="font-bold text-white">Explore</h3>
            {navItems.slice(1).map(([label, target]) => (
              <button key={target} onClick={() => navigate(target)} className="mt-3 block text-sm text-gray-400 hover:text-white">{label}</button>
            ))}
          </div>
          <div>
            <h3 className="font-bold text-white">Your account</h3>
            <button onClick={() => navigate("dashboard")} className="mt-3 block text-sm text-gray-400 hover:text-white">Dashboard</button>
            <button onClick={() => navigate("auth")} className="mt-3 block text-sm text-gray-400 hover:text-white">Login / Register</button>
            <button onClick={() => navigate("provider")} className="mt-3 block text-sm text-gray-400 hover:text-white">Partner portal</button>
          </div>
          <div>
            <h3 className="font-bold text-white">Made for urban living</h3>
            <p className="mt-3 text-sm leading-7 text-gray-400">Find rentals, home essentials, local help and shared expense tools in one place.</p>
            <p className="mt-3 text-sm text-gray-400"><MapPin className="mr-1 inline" size={14} />Greater Noida, India</p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © 2026 Dwello. University project demo. All rights reserved.
        </div>
      </footer>

      {notice && (
        <div className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-2xl">
          <CheckCircle2 size={18} className="text-green-400" />{notice}
        </div>
      )}
    </div>
  );
}

export default App;
