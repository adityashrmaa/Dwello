
import { useEffect, useState } from "react";
import {
  Home, Search, MapPin, Heart, Menu, X, Sofa, Wrench, Users,
  Building2, User, LogOut, Plus, Trash2, ArrowRight, Star,
  ShieldCheck, CheckCircle2, Wallet, CalendarDays, IndianRupee,
  KeyRound, Refrigerator, WashingMachine, AirVent, Sparkles,
  ChevronRight, Phone, Mail, ArrowDownUp, Receipt, UserPlus,
  CircleDollarSign, Handshake, LayoutDashboard
} from "lucide-react";

const initialProperties = [
  { id: 1, title: "Modern 2 BHK Apartment", location: "Alpha 1, Greater Noida", type: "Apartment", price: 15000, beds: 2, rating: 4.8, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900", description: "Beautiful furnished apartment with spacious rooms, modular kitchen and excellent connectivity." },
  { id: 2, title: "Premium Boys PG", location: "Knowledge Park 3, Greater Noida", type: "PG", price: 7500, beds: 1, rating: 4.7, image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900", description: "Comfortable PG accommodation with Wi-Fi, meals and housekeeping facilities." },
  { id: 3, title: "Cozy Studio Apartment", location: "Pari Chowk, Greater Noida", type: "Studio", price: 11000, beds: 1, rating: 4.9, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900", description: "A modern studio apartment perfect for students and working professionals." },
  { id: 4, title: "Spacious Family Flat", location: "Sector Alpha 2, Greater Noida", type: "Apartment", price: 18000, beds: 3, rating: 4.6, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900", description: "Spacious family home with balcony, parking and nearby markets." },
  { id: 5, title: "Affordable Student PG", location: "Knowledge Park 2, Greater Noida", type: "PG", price: 6500, beds: 1, rating: 4.5, image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900", description: "Budget-friendly student accommodation near colleges and public transport." },
  { id: 6, title: "Premium Furnished Flat", location: "Sector Beta, Greater Noida", type: "Apartment", price: 20000, beds: 2, rating: 4.9, image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900", description: "Fully furnished apartment with modern interiors and premium amenities." }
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

const initialGroups = [
  {
    id: "group-home",
    name: "My Flat",
    members: [
      { id: "member-me", name: "Me" },
      { id: "member-1", name: "Roommate 1" },
      { id: "member-2", name: "Roommate 2" },
      { id: "member-3", name: "Roommate 3" }
    ]
  }
];

const readStore = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const money = value =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  })}`;

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [properties, setProperties] = useState(() => readStore("dwello-properties", initialProperties));
  const [favorites, setFavorites] = useState(() => readStore("dwello-favorites", []));
  const [bookings, setBookings] = useState(() => readStore("dwello-bookings", []));
  const [expenses, setExpenses] = useState(() => readStore("dwello-expenses", []));
  const [requests, setRequests] = useState(() => readStore("dwello-requests", []));
  const [user, setUser] = useState(() => readStore("dwello-user", null));
  const [providerProfile, setProviderProfile] = useState(() => readStore("dwello-provider-profile", { businessName: "", contactName: "", email: "", phone: "" }));
  const [applianceSearch, setApplianceSearch] = useState("");
  const [applianceFilter, setApplianceFilter] = useState("All");
  const [selectedAppliance, setSelectedAppliance] = useState(null);
  const [serviceSearch, setServiceSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [editingListingId, setEditingListingId] = useState(null);

  // Advanced bill splitter state
  const [groups, setGroups] = useState(() => readStore("dwello-groups", initialGroups));
  const [settlements, setSettlements] = useState(() => readStore("dwello-settlements", []));
  const [selectedGroupId, setSelectedGroupId] = useState(() => {
    const saved = readStore("dwello-groups", initialGroups);
    return saved[0]?.id || "group-home";
  });

  const [groupForm, setGroupForm] = useState("");
  const [memberForm, setMemberForm] = useState("");
  const [showGroupForm, setShowGroupForm] = useState(false);
  const [showMemberForm, setShowMemberForm] = useState(false);

  const [expenseForm, setExpenseForm] = useState({
    title: "",
    amount: "",
    paidBy: "member-me",
    splitBetween: ["member-me", "member-1", "member-2", "member-3"]
  });

  const [settlementForm, setSettlementForm] = useState({
    from: "",
    to: "",
    amount: ""
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [listingForm, setListingForm] = useState({
    title: "", location: "", price: "", type: "Apartment", image: ""
  });

  useEffect(() => localStorage.setItem("dwello-properties", JSON.stringify(properties)), [properties]);
  useEffect(() => localStorage.setItem("dwello-favorites", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("dwello-bookings", JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem("dwello-expenses", JSON.stringify(expenses)), [expenses]);
  useEffect(() => localStorage.setItem("dwello-requests", JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem("dwello-user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("dwello-provider-profile", JSON.stringify(providerProfile)), [providerProfile]);
  useEffect(() => localStorage.setItem("dwello-groups", JSON.stringify(groups)), [groups]);
  useEffect(() => localStorage.setItem("dwello-settlements", JSON.stringify(settlements)), [settlements]);

  const notify = message => {
    setNotice(message);
    setTimeout(() => setNotice(""), 2800);
  };

  const navigate = next => {
    setPage(next);
    if (next !== "property-detail") setSelected(null);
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

  if (kind === "Property visit") {
    setRequests(old => [
      {
        id: Date.now(),
        title: item.title || item.name,
        propertyId: item.id,
        kind: "Property Visit",
        location: item.location || "",
        price: item.price || 0,
        customerName: user.name || "Dwello Customer",
        customerEmail: user.email || "",
        date: new Date().toLocaleDateString(),
        status: "Pending",
      },
      ...old,
    ]);

    notify("Your property visit request has been submitted!");
    return;
  }

  setBookings(old => [
    {
      id: Date.now(),
      title: item.title || item.name,
      kind,
      date: new Date().toLocaleDateString(),
      status: "Pending",
    },
    ...old,
  ]);

  notify("Your request has been submitted!");
};

  const handleAuth = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") || "Dwello User";
    const email = data.get("email");

    setUser({ name, email });
    notify("Welcome to Dwello!");
    navigate("dashboard");
  };

  

const resetListingForm = () => {
  setEditingListingId(null);
  setListingForm({
    title: "",
    location: "",
    price: "",
    type: "Apartment",
    image: ""
  });
};

const addListing = e => {
  e.preventDefault();

  if (
    !listingForm.title.trim() ||
    !listingForm.location.trim() ||
    !listingForm.price ||
    Number(listingForm.price) <= 0
  ) {
    return notify("Please enter valid listing details");
  }

  const newListing = {
    id: Date.now(),
    ...listingForm,
    price: Number(listingForm.price),
    image: listingForm.image.trim() ||
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    beds: 1,
    rating: 5,
    available: true,
    description: "New property listed on Dwello."
  };

  setProperties(old => [newListing, ...old]);
  resetListingForm();
  notify("Property published successfully!");
};

const toggleListingAvailability = id => {
  setProperties(old =>
    old.map(property =>
      String(property.id) === String(id)
        ? { ...property, available: property.available === false }
        : property
    )
  );

  notify("Listing availability updated!");
};

const deleteListing = id => {
  if (!window.confirm("Are you sure you want to delete this listing?")) {
    return;
  }

  setProperties(old =>
    old.filter(property => String(property.id) !== String(id))
  );

  if (String(editingListingId) === String(id)) {
    resetListingForm();
  }

  notify("Listing deleted successfully!");
};

const startEditListing = property => {
  setEditingListingId(property.id);

  setListingForm({
    title: property.title || "",
    location: property.location || "",
    price: String(property.price ?? ""),
    type: property.type || "Apartment",
    image: property.image || ""
  });

  document.getElementById("listing-form-section")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const updateListing = e => {
  e.preventDefault();

  if (editingListingId === null) return;

  if (
    !listingForm.title.trim() ||
    !listingForm.location.trim() ||
    !listingForm.price ||
    Number(listingForm.price) <= 0
  ) {
    return notify("Please enter valid listing details");
  }

  setProperties(old =>
    old.map(property =>
      String(property.id) === String(editingListingId)
        ? {
            ...property,
            ...listingForm,
            price: Number(listingForm.price),
            image: listingForm.image.trim() || property.image
          }
        : property
    )
  );

  resetListingForm();
  notify("Listing updated successfully!");
};

const saveProviderProfile = e => {
  e.preventDefault();
  if (!providerProfile.contactName.trim() || !providerProfile.email.trim()) {
    return notify("Please add your contact name and email");
  }
  notify("Provider profile saved successfully!");
};

const updateCustomerRequestStatus = (requestId, status) => {
  setRequests(old => old.map(item =>
    String(item.id) === String(requestId) ? { ...item, status } : item
  ));
  notify(`Request marked ${status.toLowerCase()}`);
};


  const filteredProperties = properties.filter(p => {
    const matchesSearch = `${p.title} ${p.location}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filter === "All" || p.type === filter;
    return matchesSearch && matchesType;
  });

  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const toggleFavorite = id => {
    setFavorites(old =>
      old.includes(id) ? old.filter(item => item !== id) : [...old, id]
    );
    notify(favorites.includes(id) ? "Removed from saved homes" : "Added to saved homes");
  };

  // --------------------------------------------------
  // ADVANCED BILL SPLITTER LOGIC
  // --------------------------------------------------

  const activeGroup = groups.find(group => group.id === selectedGroupId) || groups[0];

  const createGroup = e => {
    e.preventDefault();

    const name = groupForm.trim();
    if (!name) return notify("Enter a group name");

    const group = {
      id: `group-${Date.now()}`,
      name,
      members: [
        { id: `member-${Date.now()}`, name: user?.name || "Me" }
      ]
    };

    setGroups(old => [...old, group]);
    setSelectedGroupId(group.id);
    setExpenseForm({
      title: "",
      amount: "",
      paidBy: group.members[0].id,
      splitBetween: [group.members[0].id]
    });
    setGroupForm("");
    setShowGroupForm(false);
    notify("Household group created!");
  };

  const addMember = e => {
    e.preventDefault();

    const name = memberForm.trim();
    if (!name || !activeGroup) return notify("Enter a member name");

    if (activeGroup.members.some(member => member.name.toLowerCase() === name.toLowerCase())) {
      return notify("This member already exists");
    }

    const member = {
      id: `member-${Date.now()}`,
      name
    };

    setGroups(old => old.map(group =>
      group.id === activeGroup.id
        ? { ...group, members: [...group.members, member] }
        : group
    ));

    setExpenseForm(old => ({
      ...old,
      splitBetween: [...old.splitBetween, member.id]
    }));

    setMemberForm("");
    setShowMemberForm(false);
    notify(`${name} added to the group`);
  };

  const changeGroup = id => {
    const group = groups.find(item => item.id === id);
    setSelectedGroupId(id);

    setExpenseForm({
      title: "",
      amount: "",
      paidBy: group?.members[0]?.id || "",
      splitBetween: group?.members.map(member => member.id) || []
    });
  };

  const toggleSplitMember = id => {
    setExpenseForm(old => ({
      ...old,
      splitBetween: old.splitBetween.includes(id)
        ? old.splitBetween.filter(memberId => memberId !== id)
        : [...old.splitBetween, id]
    }));
  };

  const addExpense = e => {
    e.preventDefault();

    if (!activeGroup) return notify("Create a group first");
    if (!expenseForm.title.trim() || Number(expenseForm.amount) <= 0) {
      return notify("Enter valid expense details");
    }
    if (!expenseForm.paidBy) return notify("Select who paid");
    if (!expenseForm.splitBetween.length) return notify("Select at least one member to split");

    const expense = {
      id: Date.now(),
      groupId: activeGroup.id,
      title: expenseForm.title.trim(),
      amount: Number(expenseForm.amount),
      paidBy: activeGroup.members.find(m => m.id === expenseForm.paidBy)?.name || "Unknown",
      paidById: expenseForm.paidBy,
      splitBetween: expenseForm.splitBetween,
      split: String(expenseForm.splitBetween.length),
      date: new Date().toLocaleDateString()
    };

    setExpenses(old => [...old, expense]);

    setExpenseForm(old => ({
      ...old,
      title: "",
      amount: "",
      splitBetween: activeGroup.members.map(member => member.id)
    }));

    notify("Expense added successfully!");
  };

  // Calculate net balances for the selected group.
  // Positive balance = person should receive money.
  // Negative balance = person owes money.
  const calculateBalances = () => {
    if (!activeGroup) return [];

    const balances = activeGroup.members.map(member => ({
      ...member,
      paid: 0,
      share: 0,
      balance: 0
    }));

    const findBalance = id => balances.find(person => person.id === id);

    expenses.forEach(expense => {
      let participantIds = [];
      let payerId = expense.paidById;

      if (expense.groupId) {
        if (expense.groupId !== activeGroup.id) return;
        participantIds = expense.splitBetween || [];
      } else {
        // Compatibility with expenses saved by the earlier Bill Splitter.
        if (activeGroup.id !== groups[0]?.id) return;
        const count = Math.max(1, Number(expense.split) || 1);
        participantIds = activeGroup.members.slice(0, count).map(m => m.id);
        payerId = activeGroup.members.find(m => m.name === expense.paidBy)?.id
          || activeGroup.members[0]?.id;
      }

      const amount = Number(expense.amount) || 0;
      const participants = participantIds.map(findBalance).filter(Boolean);
      const payer = findBalance(payerId);

      if (!participants.length || !payer) return;

      payer.paid += amount;

      const share = amount / participants.length;
      participants.forEach(person => {
        person.share += share;
      });
    });

    balances.forEach(person => {
      person.balance = person.paid - person.share;
    });

    // Apply recorded settlements to outstanding balances.
    settlements
      .filter(item => item.groupId === activeGroup.id)
      .forEach(item => {
        const from = findBalance(item.from);
        const to = findBalance(item.to);
        const amount = Number(item.amount) || 0;

        if (from && to) {
          from.balance += amount;
          to.balance -= amount;
        }
      });

    return balances;
  };

  const balances = calculateBalances();

  // Convert balances into suggested payments.
  const calculateDebts = () => {
    const creditors = balances
      .filter(person => person.balance > 0.009)
      .map(person => ({ id: person.id, name: person.name, amount: person.balance }));

    const debtors = balances
      .filter(person => person.balance < -0.009)
      .map(person => ({ id: person.id, name: person.name, amount: -person.balance }));

    const debts = [];
    let i = 0;
    let j = 0;

    while (i < debtors.length && j < creditors.length) {
      const amount = Math.min(debtors[i].amount, creditors[j].amount);

      if (amount > 0.009) {
        debts.push({
          from: debtors[i].id,
          fromName: debtors[i].name,
          to: creditors[j].id,
          toName: creditors[j].name,
          amount
        });
      }

      debtors[i].amount -= amount;
      creditors[j].amount -= amount;

      if (debtors[i].amount < 0.009) i++;
      if (creditors[j].amount < 0.009) j++;
    }

    return debts;
  };

  const debts = calculateDebts();

  const recordSettlement = (from, to, amount) => {
    if (!activeGroup || !from || !to || from === to || Number(amount) <= 0) {
      return notify("Invalid settlement details");
    }

    setSettlements(old => [
      ...old,
      {
        id: Date.now(),
        groupId: activeGroup.id,
        from,
        to,
        amount: Number(amount),
        date: new Date().toLocaleDateString()
      }
    ]);

    setSettlementForm({ from: "", to: "", amount: "" });
    notify("Settlement recorded successfully!");
  };

  const submitSettlement = e => {
    e.preventDefault();
    recordSettlement(
      settlementForm.from,
      settlementForm.to,
      settlementForm.amount
    );
  };

  const deleteExpense = id => {
    setExpenses(old => old.filter(item => item.id !== id));
    notify("Expense deleted");
  };

  const deleteSettlement = id => {
    setSettlements(old => old.filter(item => item.id !== id));
    notify("Settlement record deleted");
  };

  const groupExpenses = expenses.filter(item =>
    item.groupId === activeGroup?.id ||
    (!item.groupId && activeGroup?.id === groups[0]?.id)
  );

  const groupTotal = groupExpenses.reduce(
    (sum, item) => sum + Number(item.amount || 0), 0
  );

  const totalPaid = balances.reduce((sum, person) => sum + person.paid, 0);
  const totalOwed = balances.reduce((sum, person) => sum + person.share, 0);
  const groupSettlements = settlements.filter(item => item.groupId === activeGroup?.id);

  const navItems = [
    ["Home", "home", Home],
    ["Homes & PGs", "properties", Building2],
    ["Appliances", "appliances", Sofa],
    ["Services", "services", Wrench],
    ["Split bills", "bills", Wallet],
    ["Provider Portal", "provider", Building2]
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

  const Empty = ({ title, text }) => (
    <div className="py-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
        <Search size={21} />
      </div>
      <h3 className="mt-4 font-bold">{title}</h3>
      <p className="mt-2 text-sm text-gray-500">{text}</p>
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
            {money(item.price)}<span className="text-xs font-medium text-gray-400">/month</span>
          </p>
          <Button onClick={() => { setSelected(item); navigate("property-detail"); }} className="px-4 py-2">
            Details <ChevronRight className="ml-1 inline" size={15} />
          </Button>
        </div>
      </div>
    </article>
  );

  
const ApplianceCard = ({ item }) => (
  <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <img
      src={item.image}
      alt={item.name}
      className="h-48 w-full object-cover"
    />

    <div className="p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
        {item.category}
      </p>

      <h3 className="mt-2 font-bold text-gray-900">{item.name}</h3>

      <p className="mt-1 text-sm text-gray-500">{item.description}</p>

      <p className="mt-5 text-xl font-extrabold text-indigo-600">
        ₹{item.price}
        <span className="text-xs font-normal text-gray-400"> /month</span>
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          onClick={() => {
            setSelectedAppliance(item);
            navigate("appliance-detail");
          }}
          className="flex-1"
        >
          View details
        </Button>

        <Button
          onClick={() => bookItem(item, "Appliance rental")}
          className="flex-1"
        >
          Rent now
        </Button>
      </div>
    </div>
  </article>
);


  
const ServiceCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={24} />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <h3 className="font-bold text-gray-900">{item.name}</h3>
        <span className="flex items-center gap-1 text-sm font-semibold text-gray-700">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          {item.rating}
        </span>
      </div>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {item.description}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
        <p className="font-extrabold text-indigo-600">
          From ₹{item.price}
        </p>
        <span className="text-xs text-gray-400">{item.category}</span>
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          onClick={() => {
            setSelectedService(item);
            navigate("service-detail");
          }}
          className="flex-1"
        >
          View Details
        </Button>

        <Button
          onClick={() => bookItem(item, "Service booking")}
          className="flex-1"
        >
          Hire Now
        </Button>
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
      ) : <Empty title="No properties found" text="Try changing your search or filters." />}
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
          <p className="mt-6 text-3xl font-extrabold text-indigo-600">{money(selected.price)}<span className="text-sm font-normal text-gray-400"> / month</span></p>
          <p className="mt-5 leading-7 text-gray-600">{selected.description}</p>
          <div className="mt-6 flex gap-5 text-sm text-gray-600"><span>⭐ {selected.rating} rating</span><span>🏠 {selected.beds} bedroom(s)</span></div>
          <Button onClick={() => bookItem(selected, "Property visit")} className="mt-8 w-full sm:w-auto">
            Request a visit <CalendarDays className="ml-2 inline" size={17} />
          </Button>
        </div>
      </div>
    </main>
  ) : <Empty title="No property selected" text="Choose a property to view its details." />;

  
const AppliancesPage = () => {
  const categories = [
    "All",
    ...new Set(appliances.map(item => item.category))
  ];

  const filteredAppliances = appliances.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(applianceSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(applianceSearch.toLowerCase());

    const matchesCategory =
      applianceFilter === "All" || item.category === applianceFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

      <SectionTitle
        eyebrow="Appliance rentals"
        title="Set up your home, affordably."
        subtitle="Find and rent essential home appliances with flexible monthly plans."
      />

      <div className="mb-8 grid gap-4 rounded-2xl bg-indigo-50 p-6 sm:grid-cols-3">
        <div>
          <Refrigerator className="text-indigo-600" />
          <p className="mt-3 font-bold">No heavy investment</p>
          <p className="mt-1 text-xs text-gray-600">Pay monthly instead of buying.</p>
        </div>

        <div>
          <ShieldCheck className="text-indigo-600" />
          <p className="mt-3 font-bold">Convenient rental</p>
          <p className="mt-1 text-xs text-gray-600">Choose appliances easily.</p>
        </div>

        <div>
          <CheckCircle2 className="text-indigo-600" />
          <p className="mt-3 font-bold">Simple process</p>
          <p className="mt-1 text-xs text-gray-600">Submit a rental request in a few clicks.</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

          <input
            type="text"
            value={applianceSearch}
            onChange={e => setApplianceSearch(e.target.value)}
            placeholder="Search refrigerators, ACs, washing machines..."
            className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-gray-900 shadow-sm"
          />
        </div>
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setApplianceFilter(category)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              applianceFilter === category
                ? "bg-indigo-600 text-white"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-indigo-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Available appliances
        </h2>
        <span className="text-sm text-gray-500">
          {filteredAppliances.length} results
        </span>
      </div>

      {filteredAppliances.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredAppliances.map(item => (
            <ApplianceCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <Search className="mx-auto mb-4 text-gray-400" size={40} />
          <h3 className="text-lg font-bold text-gray-900">
            No appliances found
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or category.
          </p>
          <button
            onClick={() => {
              setApplianceSearch("");
              setApplianceFilter("All");
            }}
            className="mt-4 font-semibold text-indigo-600"
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
};

const ApplianceDetailPage = () => selectedAppliance ? (
  <main className="mx-auto max-w-6xl px-5 py-12">

    <button
      onClick={() => navigate("appliances")}
      className="mb-6 font-semibold text-indigo-600"
    >
      ← Back to appliances
    </button>

    <div className="grid gap-8 md:grid-cols-2">

      <img
        src={selectedAppliance.image}
        alt={selectedAppliance.name}
        className="h-80 w-full rounded-3xl object-cover"
      />

      <div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
          {selectedAppliance.category}
        </span>

        <h1 className="mt-4 text-3xl font-extrabold text-gray-900">
          {selectedAppliance.name}
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          {selectedAppliance.description}
        </p>

        <p className="mt-6 text-3xl font-extrabold text-indigo-600">
          ₹{selectedAppliance.price}
          <span className="text-sm font-normal text-gray-400"> / month</span>
        </p>

        <div className="mt-6 rounded-xl bg-indigo-50 p-4">
          <p className="font-semibold text-gray-900">Rental information</p>
          <p className="mt-2 text-sm text-gray-600">
            Submit a rental request to enquire about availability and delivery.
          </p>
        </div>

        <Button
          onClick={() => bookItem(selectedAppliance, "Appliance rental")}
          className="mt-8 w-full sm:w-auto"
        >
          Rent this appliance
        </Button>
      </div>
    </div>
  </main>
) : (
  <Empty
    title="No appliance selected"
    text="Choose an appliance to view its details."
  />
);

const ServiceDetailPage = () => selectedService ? (
  <main className="mx-auto max-w-6xl px-5 py-12">
    <button
      onClick={() => navigate("services")}
      className="mb-6 font-semibold text-indigo-600"
    >
      ← Back to services
    </button>

    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex min-h-80 items-center justify-center rounded-3xl bg-indigo-50">
        {(() => {
          const Icon = selectedService.icon;
          return <Icon size={110} className="text-indigo-500" />;
        })()}
      </div>

      <div>
        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700">
          {selectedService.category}
        </span>

        <h1 className="mt-4 text-3xl font-extrabold text-gray-900">
          {selectedService.name}
        </h1>

        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
          <Star size={17} className="fill-yellow-400 text-yellow-400" />
          <span className="font-bold">{selectedService.rating}</span>
          <span>Customer rating</span>
        </div>

        <p className="mt-5 leading-7 text-gray-600">
          {selectedService.description}
        </p>

        <p className="mt-7 text-3xl font-extrabold text-indigo-600">
          ₹{selectedService.price}
          <span className="text-sm font-normal text-gray-400">
            {" "} / starting price
          </span>
        </p>

        <div className="mt-7 rounded-xl bg-purple-50 p-5">
          <p className="font-semibold text-gray-900">
            About this service
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Submit a service request to enquire about availability,
            pricing and scheduling with a local professional.
          </p>
        </div>

        <Button
          onClick={() => bookItem(selectedService, "Service booking")}
          className="mt-8 w-full sm:w-auto"
        >
          Request this service
        </Button>
      </div>
    </div>
  </main>
) : (
  <Empty
    title="No service selected"
    text="Choose a service to view its details."
  />
);


  
const ServicesPage = () => {
  const categories = ["All", ...new Set(services.map(item => item.category))];

  const filteredServices = services.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(serviceSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(serviceSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(serviceSearch.toLowerCase());

    const matchesCategory =
      serviceFilter === "All" || item.category === serviceFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <SectionTitle
        eyebrow="Local services"
        title="A little help goes a long way."
        subtitle="Find trusted professionals for your everyday household needs."
      />

      <div className="mb-8 flex flex-wrap gap-3">
        {["Verified providers", "Easy booking requests", "Convenient services"].map(x => (
          <span
            key={x}
            className="rounded-full bg-purple-50 px-4 py-2 text-xs font-semibold text-purple-700"
          >
            <CheckCircle2 className="mr-1 inline" size={14} />
            {x}
          </span>
        ))}
      </div>

      <div className="mb-7">
        <input
          type="text"
          value={serviceSearch}
          onChange={e => setServiceSearch(e.target.value)}
          placeholder="Search cooks, cleaners, electricians..."
          className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setServiceFilter(category)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              serviceFilter === category
                ? "bg-indigo-500 text-white shadow-sm"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-indigo-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map(item => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
          <Sparkles size={38} className="mx-auto text-gray-400" />
          <h3 className="mt-4 text-lg font-bold text-gray-800">
            No services found
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Try another search or category.
          </p>
          <button
            onClick={() => {
              setServiceSearch("");
              setServiceFilter("All");
            }}
            className="mt-5 font-semibold text-indigo-600"
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
};


  // --------------------------------------------------
  // ADVANCED BILL SPLITTER PAGE
  // --------------------------------------------------

  const BillsPage = () => (
    <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionTitle
          eyebrow="Smart bill splitter"
          title="Split bills, not friendships."
          subtitle="Create household groups, record shared expenses and track exactly who owes whom."
        />
        <Button onClick={() => setShowGroupForm(!showGroupForm)} className="mb-8 shrink-0">
          <Plus size={17} className="mr-2 inline" /> New group
        </Button>
      </div>

      {showGroupForm && (
        <form onSubmit={createGroup} className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <h3 className="font-bold text-gray-900">Create a household group</h3>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              value={groupForm}
              onChange={e => setGroupForm(e.target.value)}
              placeholder="e.g. Alpha 1 Flatmates"
              className="min-w-0 flex-1 rounded-xl border bg-white px-4 py-3 text-sm"
              required
            />
            <Button type="submit"><Plus size={16} className="mr-1 inline" /> Create group</Button>
            <Button variant="outline" onClick={() => setShowGroupForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="mb-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Users size={23} />
            </div>
            <div>
              <h3 className="font-extrabold">Your household groups</h3>
              <p className="mt-1 text-xs text-gray-500">Select a group to view its expenses and balances.</p>
            </div>
          </div>
          <select
            value={activeGroup?.id || ""}
            onChange={e => changeGroup(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold"
          >
            {groups.map(group => <option key={group.id} value={group.id}>{group.name}</option>)}
          </select>
        </div>

        {activeGroup && (
          <div className="mt-5 border-t border-gray-100 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-gray-800">{activeGroup.name}</p>
                <p className="mt-1 text-xs text-gray-500">{activeGroup.members.length} group members</p>
              </div>
              <Button variant="soft" onClick={() => setShowMemberForm(!showMemberForm)}>
                <UserPlus size={16} className="mr-2 inline" /> Add member
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {activeGroup.members.map((member, index) => (
                <span key={member.id} className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                  {member.name}
                  {index === 0 && <span className="text-indigo-500">·</span>}
                </span>
              ))}
            </div>

            {showMemberForm && (
              <form onSubmit={addMember} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  value={memberForm}
                  onChange={e => setMemberForm(e.target.value)}
                  placeholder="Enter roommate's name"
                  className="min-w-0 flex-1 rounded-xl border px-4 py-3 text-sm"
                  required
                />
                <Button type="submit"><Plus size={16} className="mr-1 inline" /> Add member</Button>
                <Button variant="outline" onClick={() => setShowMemberForm(false)}>Cancel</Button>
              </form>
            )}
          </div>
        )}
      </div>

      {!activeGroup ? (
        <Empty title="No groups available" text="Create a household group to get started." />
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Total group expenses", value: money(groupTotal), icon: Receipt, color: "bg-indigo-50 text-indigo-600" },
              { label: "Members", value: activeGroup.members.length, icon: Users, color: "bg-purple-50 text-purple-600" },
              { label: "Expense records", value: groupExpenses.length, icon: Wallet, color: "bg-emerald-50 text-emerald-600" },
              { label: "Settlements recorded", value: groupSettlements.length, icon: Handshake, color: "bg-orange-50 text-orange-600" }
            ].map(item => (
              <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                  <item.icon size={21} />
                </div>
                <p className="mt-4 text-sm text-gray-500">{item.label}</p>
                <p className="mt-1 text-2xl font-extrabold text-gray-900">{item.value}</p>
              </div>
            ))}
          </section>

          <section className="mt-7 grid gap-6 lg:grid-cols-5">
            <form onSubmit={addExpense} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Plus size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold">Add an expense</h3>
                  <p className="text-xs text-gray-500">Record a payment made by any group member.</p>
                </div>
              </div>

              <label className="mt-6 block text-sm font-semibold">Expense name</label>
              <input
                required
                value={expenseForm.title}
                onChange={e => setExpenseForm({ ...expenseForm, title: e.target.value })}
                placeholder="e.g. Electricity bill, groceries, Wi-Fi"
                className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
              />

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold">Amount (₹)</label>
                  <input
                    required min="1" type="number" step="0.01"
                    value={expenseForm.amount}
                    onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    placeholder="Enter amount"
                    className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold">Paid by</label>
                  <select
                    value={expenseForm.paidBy}
                    onChange={e => setExpenseForm({ ...expenseForm, paidBy: e.target.value })}
                    className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
                  >
                    {activeGroup.members.map(member => (
                      <option key={member.id} value={member.id}>{member.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-sm font-semibold">Split between</label>
                  <button
                    type="button"
                    onClick={() => setExpenseForm(old => ({
                      ...old,
                      splitBetween: activeGroup.members.map(m => m.id)
                    }))}
                    className="text-xs font-bold text-indigo-600"
                  >
                    Select everyone
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">Choose the people who share this expense.</p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {activeGroup.members.map(member => {
                    const checked = expenseForm.splitBetween.includes(member.id);
                    return (
                      <label key={member.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${checked ? "border-indigo-300 bg-indigo-50" : "border-gray-200 hover:bg-gray-50"}`}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSplitMember(member.id)}
                          className="h-4 w-4 accent-indigo-600"
                        />
                        <span className="text-sm font-semibold text-gray-700">{member.name}</span>
                      </label>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs font-medium text-indigo-600">
                  {expenseForm.splitBetween.length} member(s) selected
                  {expenseForm.amount && expenseForm.splitBetween.length > 0 &&
                    ` · ${money(Number(expenseForm.amount) / expenseForm.splitBetween.length)} per person`}
                </p>
              </div>

              <Button type="submit" className="mt-6 w-full">
                <Plus size={17} className="mr-2 inline" /> Add expense
              </Button>
            </form>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-700 to-purple-700 p-6 text-white lg:col-span-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Wallet size={25} />
              </div>
              <p className="mt-5 text-sm text-indigo-100">Total household spending</p>
              <p className="mt-2 text-4xl font-extrabold">{money(groupTotal)}</p>
              <div className="mt-6 rounded-xl bg-white/10 p-4">
                <p className="text-sm text-indigo-100">Average expense per member</p>
                <p className="mt-2 text-2xl font-bold">
                  {money(activeGroup.members.length ? groupTotal / activeGroup.members.length : 0)}
                </p>
              </div>
              <div className="mt-4 rounded-xl bg-white/10 p-4">
                <p className="text-sm text-indigo-100">Total payments recorded</p>
                <p className="mt-2 text-2xl font-bold">{money(totalPaid)}</p>
              </div>
              <p className="mt-5 text-xs leading-5 text-indigo-100">
                Expenses are split equally among the members selected for each expense. This demo records settlements but does not process real payments.
              </p>
            </div>
          </section>

          <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">Member balances</h3>
                <p className="mt-1 text-sm text-gray-500">See how much each member paid, owes or should receive.</p>
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                {activeGroup.members.length} members
              </span>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                    <th className="rounded-l-lg px-4 py-3">Member</th>
                    <th className="px-4 py-3">Paid</th>
                    <th className="px-4 py-3">Share</th>
                    <th className="rounded-r-lg px-4 py-3">Net balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {balances.map(person => (
                    <tr key={person.id}>
                      <td className="px-4 py-4 font-semibold text-gray-800">{person.name}</td>
                      <td className="px-4 py-4">{money(person.paid)}</td>
                      <td className="px-4 py-4">{money(person.share)}</td>
                      <td className={`px-4 py-4 font-bold ${person.balance > 0.009 ? "text-emerald-600" : person.balance < -0.009 ? "text-red-500" : "text-gray-500"}`}>
                        {Math.abs(person.balance) < 0.009
                          ? "Settled"
                          : person.balance > 0
                            ? `Gets ${money(person.balance)}`
                            : `Owes ${money(Math.abs(person.balance))}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-gray-400">
              Positive balance means the member should receive money. Negative balance means the member owes money.
            </p>
          </section>

          <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ArrowDownUp size={22} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold">Who owes whom?</h3>
                <p className="mt-1 text-sm text-gray-500">Suggested payments to settle all outstanding balances.</p>
              </div>
            </div>

            {debts.length ? (
              <div className="mt-5 space-y-3">
                {debts.map((debt, index) => (
                  <div key={`${debt.from}-${debt.to}-${index}`} className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                      <span className="rounded-lg bg-red-50 px-3 py-2 text-red-600">{debt.fromName}</span>
                      <ArrowRight size={17} className="text-gray-400" />
                      <span className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-700">{debt.toName}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-lg font-extrabold text-gray-900">{money(debt.amount)}</p>
                      <button
                        onClick={() => recordSettlement(debt.from, debt.to, debt.amount)}
                        className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                      >
                        Mark settled
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-emerald-50 p-5 text-center">
                <CheckCircle2 size={30} className="mx-auto text-emerald-600" />
                <p className="mt-2 font-bold text-emerald-800">Everyone is settled up!</p>
                <p className="mt-1 text-sm text-emerald-700">There are no outstanding payments in this group.</p>
              </div>
            )}
          </section>

          <section className="mt-7 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold">Record a settlement</h3>
              <p className="mt-1 text-sm text-gray-500">Record a payment made between two group members.</p>

              <form onSubmit={submitSettlement} className="mt-5 space-y-4">
                <div>
                  <label className="block text-sm font-semibold">Paid by</label>
                  <select
                    required
                    value={settlementForm.from}
                    onChange={e => setSettlementForm(old => ({ ...old, from: e.target.value }))}
                    className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
                  >
                    <option value="">Select member</option>
                    {activeGroup.members.map(member => <option key={member.id} value={member.id}>{member.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold">Paid to</label>
                  <select
                    required
                    value={settlementForm.to}
                    onChange={e => setSettlementForm(old => ({ ...old, to: e.target.value }))}
                    className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
                  >
                    <option value="">Select member</option>
                    {activeGroup.members.filter(member => member.id !== settlementForm.from).map(member => (
                      <option key={member.id} value={member.id}>{member.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold">Amount (₹)</label>
                  <input
                    required min="0.01" step="0.01" type="number"
                    value={settlementForm.amount}
                    onChange={e => setSettlementForm(old => ({ ...old, amount: e.target.value }))}
                    placeholder="Enter amount"
                    className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
                  />
                </div>
                <Button type="submit" className="w-full">
                  <CheckCircle2 size={17} className="mr-2 inline" /> Record payment
                </Button>
              </form>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold">Settlement history</h3>
                  <p className="mt-1 text-sm text-gray-500">Payments recorded for this group.</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  {groupSettlements.length} records
                </span>
              </div>

              {groupSettlements.length ? (
                <div className="mt-5 space-y-3">
                  {[...groupSettlements].reverse().map(item => {
                    const from = activeGroup.members.find(m => m.id === item.from)?.name || "Member";
                    const to = activeGroup.members.find(m => m.id === item.to)?.name || "Member";
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-gray-800">{from} <ArrowRight size={13} className="mx-1 inline" /> {to}</p>
                          <p className="mt-1 text-xs text-gray-500">{item.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-emerald-600">{money(item.amount)}</span>
                          <button onClick={() => deleteSettlement(item.id)} aria-label="Delete settlement" className="rounded-lg p-2 text-red-400 hover:bg-red-50">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <Empty title="No settlements yet" text="Recorded payments will appear here." />
              )}
            </div>
          </section>

          <section className="mt-7 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">Expense history</h3>
                <p className="mt-1 text-sm text-gray-500">All expenses added to {activeGroup.name}.</p>
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
                {groupExpenses.length} records
              </span>
            </div>

            {groupExpenses.length ? (
              <div className="mt-5 divide-y">
                {[...groupExpenses].reverse().map(item => {
                  const payer = item.paidBy || activeGroup.members.find(m => m.id === item.paidById)?.name || "Unknown";
                  const splitCount = item.splitBetween?.length || Number(item.split) || 1;
                  return (
                    <div key={item.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-bold text-gray-900">{item.title}</p>
                        <p className="mt-1 text-xs text-gray-500">
                          Paid by {payer} · Split between {splitCount} member(s) · {item.date || "Previous record"}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {money(Number(item.amount) / splitCount)} per person
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-lg font-extrabold text-gray-900">{money(item.amount)}</p>
                        <button onClick={() => deleteExpense(item.id)} aria-label="Delete expense" className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <Empty title="No expenses yet" text="Add your first shared household expense." />
            )}
          </section>
        </>
      )}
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

  const DashboardPage = () => {
    const savedProperties = properties.filter(p => favorites.includes(p.id));
    const pendingBookings = bookings.filter(
  item => (item.status || "Pending") === "Pending"
);

const pendingVisitRequests = requests.filter(
  item => (item.status || "Pending") === "Pending"
);

const totalPendingRequests = pendingBookings.length + pendingVisitRequests.length;

   
const recentActivity = [
  ...bookings.map(item => ({
    id: `booking-${item.id}`,
    title: item.title,
    description: `${item.kind} · ${item.date}`,
    type: "booking",
    timestamp: Number(item.id) || 0
  })),

  ...requests.map(item => ({
    id: `visit-${item.id}`,
    title: item.title,
    description: `Property visit requested · ${item.date}`,
    type: "visit",
    timestamp: Number(item.id) || 0
  })),

  ...expenses.map(item => ({
    id: `expense-${item.id}`,
    title: item.title,
    description: `Expense added · Paid by ${item.paidBy}`,
    type: "expense",
    timestamp: Number(item.id) || 0
  }))
].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);


    const dashboardStats = [
      { label: "Saved properties", value: favorites.length, icon: Heart, color: "bg-pink-50 text-pink-600" },
      { label: "Total bookings", value: bookings.length, icon: CalendarDays, color: "bg-indigo-50 text-indigo-600" },
      { label: "Pending requests", value: totalPendingRequests, icon: Wallet, color: "bg-amber-50 text-amber-600" },
      { label: "Household expenses", value: money(totalExpenses), icon: IndianRupee, color: "bg-emerald-50 text-emerald-600" }
    ];

    return (
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-700 p-7 text-white shadow-lg sm:p-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">Your Dwello dashboard</p>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Welcome back, {user?.name?.split(" ")[0] || "there"}!</h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100">Keep track of your home search, bookings and shared household expenses — all from one place.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={() => navigate("properties")} className="bg-white !text-indigo-700 hover:!bg-indigo-50">Explore homes <ArrowRight className="ml-2 inline" size={16} /></Button>
                <Button onClick={() => navigate("bills")} variant="outline" className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20">Split a bill</Button>
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur sm:min-w-[245px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl font-extrabold">{(user?.name || "D").charAt(0).toUpperCase()}</div>
              <p className="mt-4 font-bold">{user?.name || "Dwello User"}</p>
              <p className="mt-1 break-all text-sm text-indigo-100">{user?.email || "Welcome to Dwello"}</p>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-100"><span className="h-2 w-2 rounded-full bg-emerald-300" /> Account active</span>
            </div>
          </div>
        </section>

        <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}><Icon size={21} /></div>
              <p className="mt-4 text-sm font-medium text-gray-500">{label}</p>
              <p className="mt-1 text-2xl font-extrabold text-gray-900">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-9 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><h2 className="text-lg font-extrabold text-gray-900">Booking history</h2><p className="mt-1 text-sm text-gray-500">Your property visits, rentals and service requests.</p></div>
              <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">{bookings.length} requests</span>
            </div>
            {bookings.length ? (
              <div className="mt-5 space-y-3">
                {bookings.slice(0, 5).map(item => (
                  <div key={item.id} className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><CalendarDays size={19} /></div>
                      <div className="min-w-0"><p className="truncate font-bold text-gray-900">{item.title}</p><p className="mt-1 text-xs text-gray-500">{item.kind} · {item.date}</p></div>
                    </div>
                    <span className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-bold ${item.status === "Completed" ? "bg-green-50 text-green-700" : item.status === "Cancelled" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"}`}>{item.status || "Pending"}</span>
                  </div>
                ))}
              </div>
            ) : <Empty title="No bookings yet" text="Your property visits, appliance rentals and service requests will appear here." />}
            <button onClick={() => navigate("properties")} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600">Explore homes <ArrowRight size={16} /></button>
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
                [Plus, "Open Provider Portal", "provider"]
              ].map(([Icon, label, target]) => (
                <button key={target} onClick={() => navigate(target)} className="flex w-full items-center gap-3 rounded-xl border border-gray-100 p-3 text-left transition hover:border-indigo-200 hover:bg-indigo-50">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Icon size={18} /></span>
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
              <div><h2 className="text-lg font-extrabold text-gray-900">Saved homes</h2><p className="mt-1 text-sm text-gray-500">Properties you have added to favourites.</p></div>
              <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-pink-600">{savedProperties.length} saved</span>
            </div>
            {savedProperties.length ? (
              <div className="mt-5 space-y-4">
                {savedProperties.slice(0, 4).map(property => (
                  <div key={property.id} className="flex items-center gap-3">
                    <button onClick={() => { setSelected(property); navigate("property-detail"); }} className="h-16 w-20 shrink-0 overflow-hidden rounded-xl"><img src={property.image} alt={property.title} className="h-full w-full object-cover" /></button>
                    <button onClick={() => { setSelected(property); navigate("property-detail"); }} className="min-w-0 flex-1 text-left">
                      <p className="truncate text-sm font-bold text-gray-900">{property.title}</p>
                      <p className="mt-1 truncate text-xs text-gray-500">{property.location}</p>
                      <p className="mt-1 text-sm font-extrabold text-indigo-600">{money(property.price)}<span className="font-normal text-gray-400">/month</span></p>
                    </button>
                    <button onClick={() => toggleFavorite(property.id)} aria-label="Remove saved property" className="rounded-lg p-2 text-pink-500 hover:bg-pink-50"><Heart size={18} className="fill-current" /></button>
                  </div>
                ))}
              </div>
            ) : <Empty title="No saved homes" text="Tap the heart icon on a property to keep it here for later." />}
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div><h2 className="text-lg font-extrabold text-gray-900">Recent activity</h2><p className="mt-1 text-sm text-gray-500">Your latest actions on Dwello.</p></div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">Latest 5</span>
            </div>
            {recentActivity.length ? (
              <div className="mt-5 space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${activity.type === "booking" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"}`}>
                      {activity.type === "booking" ? <CalendarDays size={17} /> : <Wallet size={17} />}
                    </div>
                    <div className="min-w-0"><p className="text-sm font-bold text-gray-800">{activity.title}</p><p className="mt-1 text-xs text-gray-500">{activity.description}</p></div>
                  </div>
                ))}
              </div>
            ) : <Empty title="Nothing to show yet" text="Your bookings and expenses will appear here as you use Dwello." />}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div><h2 className="text-lg font-extrabold text-gray-900">Household expense snapshot</h2><p className="mt-1 text-sm text-gray-500">A quick look at the expenses you are tracking.</p></div>
            <Button onClick={() => navigate("bills")}>Open bill splitter <ArrowRight className="ml-2 inline" size={16} /></Button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-gray-50 p-4"><p className="text-xs font-medium text-gray-500">Total expenses</p><p className="mt-2 text-xl font-extrabold text-gray-900">{money(totalExpenses)}</p></div>
            <div className="rounded-xl bg-gray-50 p-4"><p className="text-xs font-medium text-gray-500">Expense records</p><p className="mt-2 text-xl font-extrabold text-gray-900">{expenses.length}</p></div>
            <div className="rounded-xl bg-gray-50 p-4"><p className="text-xs font-medium text-gray-500">Average per record</p><p className="mt-2 text-xl font-extrabold text-gray-900">{money(expenses.length ? totalExpenses / expenses.length : 0)}</p></div>
          </div>
        </section>
      </main>
    );
  };

  
const ProviderPage = () => {
  const myListings = properties;

  const availableCount = myListings.filter(
    item => item.available !== false
  ).length;

  const unavailableCount = myListings.length - availableCount;

  const handleSubmit = e => {
    if (editingListingId !== null) {
      updateListing(e);
    } else {
      addListing(e);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

      <SectionTitle
        eyebrow="Partner portal"
        title="Provider Portal"
        subtitle="Manage your provider profile, property listings and incoming customer enquiries from one place."
      />

      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
        <div>
          <p className="text-sm font-bold text-indigo-900">Welcome, {providerProfile.contactName || user?.name || "Provider"}</p>
          <p className="mt-1 text-xs text-indigo-700">Your provider workspace is ready. Changes are saved in this browser demo.</p>
        </div>
        <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-indigo-700">Provider workspace</span>
      </div>

      {/* Statistics */}
      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Listings</p>
          <h3 className="mt-3 text-3xl font-extrabold text-gray-900">
            {myListings.length}
          </h3>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Available Listings</p>
          <h3 className="mt-3 text-3xl font-extrabold text-green-600">
            {availableCount}
          </h3>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Unavailable Listings</p>
          <h3 className="mt-3 text-3xl font-extrabold text-orange-600">
            {unavailableCount}
          </h3>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Customer Requests</p>
          <h3 className="mt-3 text-3xl font-extrabold text-indigo-600">{requests.length}</h3>
          <p className="mt-1 text-xs text-gray-400">{requests.filter(item => (item.status || "Pending") === "Pending").length} pending</p>
        </div>
      </div>

      {/* Provider Profile */}
      <section className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-gray-900">Provider Profile</h2>
          <p className="mt-1 text-sm text-gray-500">Keep your business and contact information up to date.</p>
        </div>
        <form onSubmit={saveProviderProfile} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold">Business / provider name</label>
            <input value={providerProfile.businessName} onChange={e => setProviderProfile(old => ({ ...old, businessName: e.target.value }))} placeholder="e.g. Sharma Properties" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-semibold">Contact person *</label>
            <input required value={providerProfile.contactName} onChange={e => setProviderProfile(old => ({ ...old, contactName: e.target.value }))} placeholder={user?.name || "Your full name"} className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-semibold">Email address *</label>
            <input required type="email" value={providerProfile.email} onChange={e => setProviderProfile(old => ({ ...old, email: e.target.value }))} placeholder={user?.email || "provider@example.com"} className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-semibold">Phone number</label>
            <input type="tel" value={providerProfile.phone} onChange={e => setProviderProfile(old => ({ ...old, phone: e.target.value }))} placeholder="Your contact number" className="mt-2 w-full rounded-xl border px-4 py-3 text-sm" />
          </div>
          <div className="sm:col-span-2"><Button type="submit">Save Provider Profile</Button></div>
        </form>
      </section>

      {/* Customer Requests */}
      <section className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-xl font-extrabold text-gray-900">Customer Requests</h2><p className="mt-1 text-sm text-gray-500">Review property visit enquiries and update their status.</p></div>
          <span className="rounded-full bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700">{requests.length} total</span>
        </div>
        {requests.length ? (
          <div className="space-y-3">
            {requests.map(request => (
              <article key={request.id} className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-gray-900">{request.title || "Property enquiry"}</h3><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${(request.status || "Pending") === "Pending" ? "bg-amber-50 text-amber-700" : (request.status === "Accepted" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-600")}`}>{request.status || "Pending"}</span></div>
                  <p className="mt-1 text-sm text-gray-500">{request.customerName || "Customer"} {request.customerEmail ? `· ${request.customerEmail}` : ""}</p>
                  <p className="mt-1 text-xs text-gray-400">{request.location || request.kind || "Property visit"} · {request.date || "Date not available"}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button type="button" onClick={() => updateCustomerRequestStatus(request.id, "Accepted")} className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700">Accept</button>
                  <button type="button" onClick={() => updateCustomerRequestStatus(request.id, "Declined")} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50">Decline</button>
                  <button type="button" onClick={() => updateCustomerRequestStatus(request.id, "Completed")} className="rounded-lg border border-indigo-200 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50">Complete</button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-gray-50 px-5 py-10 text-center"><CalendarDays size={30} className="mx-auto text-gray-400" /><p className="mt-3 font-bold text-gray-800">No customer requests yet</p><p className="mt-1 text-sm text-gray-500">New property visit enquiries will appear here.</p></div>
        )}
      </section>

      {/* Add / Edit Form */}
      <section
        id="listing-form-section"
      className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
      >

        <h2 className="text-xl font-extrabold text-gray-900">
          {editingListingId !== null ? "Edit Property" : "Publish a New Property"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Add your property details below.
        </p>

        <form onSubmit={handleSubmit} className="mt-6">

          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <label className="text-sm font-semibold">Property title *</label>
              <input
                required
                value={listingForm.title}
                onChange={e => setListingForm({ ...listingForm, title: e.target.value })}
                placeholder="e.g. 2 BHK furnished flat"
                className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Location *</label>
              <input
                required
                value={listingForm.location}
                onChange={e => setListingForm({ ...listingForm, location: e.target.value })}
                placeholder="e.g. Alpha 1, Greater Noida"
                className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Monthly rent (₹) *</label>
              <input
                required
                type="number"
                min="1"
                value={listingForm.price}
                onChange={e => setListingForm({ ...listingForm, price: e.target.value })}
                placeholder="15000"
                className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Property type</label>
              <select
                value={listingForm.type}
                onChange={e => setListingForm({ ...listingForm, type: e.target.value })}
                className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
              >
                <option>Apartment</option>
                <option>PG</option>
                <option>Studio</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="text-sm font-semibold">Image URL (optional)</label>
              <input
                value={listingForm.image}
                onChange={e => setListingForm({ ...listingForm, image: e.target.value })}
                placeholder="https://example.com/property.jpg"
                className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
              />
            </div>

          </div>

          <div className="mt-6 flex flex-wrap gap-3">

            <Button type="submit">
              <Plus className="mr-2 inline" size={17} />
              {editingListingId !== null ? "Save Changes" : "Publish Listing"}
            </Button>

            {editingListingId !== null && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditingListingId(null);
                  setListingForm({
                    title: "",
                    location: "",
                    price: "",
                    type: "Apartment",
                    image: ""
                  });
                }}
              >
                Cancel Edit
              </Button>
            )}

          </div>
        </form>
      </section>

      {/* My Listings */}
      <section className="mt-12">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">My Listings</h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage all your published properties.
            </p>
          </div>

          <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-600">
            {myListings.length} Properties
          </span>
        </div>

        {myListings.length > 0 ? (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {myListings.map(property => {

              const isAvailable = property.available !== false;

              return (
                <article
                  key={property.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                >

                  <div className="relative">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="h-48 w-full object-cover"
                    />

                    <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                      isAvailable
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}>
                      {isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="p-5">

                    <h3 className="text-lg font-bold text-gray-900">
                      {property.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      {property.location}
                    </p>

                    <p className="mt-3 text-xl font-extrabold text-indigo-600">
                      ₹{Number(property.price).toLocaleString("en-IN")}
                      <span className="text-xs font-normal text-gray-400"> /month</span>
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {property.type || "Apartment"}
                    </p>

                    

<div className="mt-5 flex flex-wrap gap-2">

  {/* Edit Listing */}
  <button
    type="button"
    onClick={() => startEditListing(property)}
    className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
  >
    Edit
  </button>

  {/* Toggle Availability */}
  <button
    type="button"
    onClick={() => toggleListingAvailability(property.id)}
    className="flex-1 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-gray-700 hover:border-indigo-400"
  >
    {isAvailable ? "Mark Unavailable" : "Mark Available"}
  </button>

  {/* Delete Listing */}
  <button
    type="button"
    onClick={() => deleteListing(property.id)}
    className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
  >
    <Trash2 size={15} className="mr-2 inline" />
    Delete Listing
  </button>

</div>



                  </div>
                </article>
              );
            })}

          </div>

        ) : (

          <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
            <Home size={42} className="mx-auto text-gray-400" />
            <h3 className="mt-4 text-lg font-bold text-gray-800">
              No listings yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Publish your first property using the form above.
            </p>
          </div>

        )}

      </section>

      {/* Partner Benefits */}
      <div className="mt-10 rounded-2xl bg-indigo-50 p-6">
        <h3 className="font-bold text-indigo-900">Partner benefits</h3>
        <p className="mt-2 text-sm leading-6 text-indigo-800">
          Showcase your property to people looking for accommodation.
          Manage your listings and availability directly through Dwello.
          This is a frontend demo portal; real provider verification and
          listing moderation will be implemented with the backend.
        </p>
      </div>

    </main>
  );
};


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
            <button onClick={() => navigate("provider")} className="text-sm font-semibold text-gray-600 hover:text-indigo-600">Provider Portal</button>
            {user ? (
              <>
                <button onClick={() => navigate("dashboard")} className="flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-bold text-indigo-700"><User size={16} />{user.name.split(" ")[0]}</button>
                <button onClick={() => { setUser(null); navigate("home"); notify("Logged out"); }} aria-label="Log out" className="rounded-xl p-2 text-gray-500 hover:bg-gray-100"><LogOut size={18} /></button>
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
            <button onClick={() => navigate("provider")} className="block w-full py-3 text-left text-sm font-semibold">Provider Portal</button>
            <button onClick={() => navigate(user ? "dashboard" : "auth")} className="mt-2 w-full rounded-xl bg-indigo-600 py-3 font-bold text-white">{user ? "My dashboard" : "Login / Register"}</button>
          </div>
        )}
      </header>
{page === "home" && HomePage()}
{page === "properties" && PropertiesPage()}
{page === "property-detail" && PropertyDetailPage()}
{page === "appliances" && AppliancesPage()}
{page === "appliance-detail" && ApplianceDetailPage()}
{page === "services" && ServicesPage()}
{page === "service-detail" && ServiceDetailPage()}
{page === "bills" && BillsPage()}
{page === "auth" && AuthPage()}
{page === "dashboard" && (user ? DashboardPage() : AuthPage())}
{page === "provider" && ProviderPage()}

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
            <button onClick={() => navigate("provider")} className="mt-3 block text-sm text-gray-400 hover:text-white">Provider Portal</button>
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
