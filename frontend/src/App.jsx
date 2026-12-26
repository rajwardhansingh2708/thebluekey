

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";
import PropertyCard from "./components/PropertyCard";
import AddProperty from "./components/AddProperty";

import {
  KeyRound,
  BadgeCheck,
  MapPin,
  Building2,
  Wallet,
  Search,
  ShieldCheck,
  Ban,
  CalendarCheck,
  Star,
  Heart,
  Plus,
  SearchX,
  GraduationCap,
} from "lucide-react";


const demoProperties = [
  {
    id: 1,
name: "Maple Student House",
type: "PG",
location: "Koramangala, Bengaluru",
college: "Christ University",
latitude: 12.9348,
longitude: 77.6101,
distanceFromCollege: 1.2,
rating: 4.8,
reviews: 124,
availability: "Available now",
tag: "POPULAR",
amenities: [
  "Wi-Fi",
  "AC",
  "Food",
  "Laundry",
  "Housekeeping",
  "Power backup",
],
    image:
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=85",
gallery: [
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=90",
],
    rooms: [
      {
        id: "maple-single",
        type: "Single",
        shortLabel: "1 sharing",
        price: 12000,
      },
      {
        id: "maple-double",
        type: "Double",
        shortLabel: "2 sharing",
        price: 9000,
      },
      {
        id: "maple-triple",
        type: "Triple",
        shortLabel: "3 sharing",
        price: 7500,
      },
      {
        id: "maple-four",
        type: "Four Sharing",
        shortLabel: "4 sharing",
        price: 6500,
      },
    ],
  },

  {
    id: 2,
    
name: "UrbanNest Student Living",
type: "Co-living",
location: "HSR Layout, Bengaluru",
college: "Christ University",
latitude: 12.9121,
longitude: 77.6446,
distanceFromCollege: 3.8,
rating: 4.7,
reviews: 98,
availability: "3 rooms left",
tag: "VERIFIED",
amenities: [
  "Wi-Fi",
  "AC",
  "Food",
  "Laundry",
  "Gym",
  "Housekeeping",
],
details: {
  food: "Breakfast & dinner included",
  security: "24/7 security, CCTV & biometric entry",
  deposit: "₹10,000 refundable deposit",
  rules: "Visitors allowed until 9 PM • No smoking",
},
    image:
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85",
gallery: [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=90",
],
    rooms: [
      {
        id: "urbannest-single",
        type: "Single",
        shortLabel: "1 sharing",
        price: 14500,
      },
      {
        id: "urbannest-double",
        type: "Double",
        shortLabel: "2 sharing",
        price: 10500,
      },
      {
        id: "urbannest-triple",
        type: "Triple",
        shortLabel: "3 sharing",
        price: 8500,
      },
    ],
  },

  {
    id: 3,
name: "The Student Village",
type: "Hostel",
location: "BTM Layout, Bengaluru",
college: "Christ University",
latitude: 12.9121,
longitude: 77.6446,
distanceFromCollege: 2.6,
rating: 4.6,
reviews: 87,
availability: "Available now",
tag: "VALUE PICK",
amenities: [
  "Wi-Fi",
  "Food",
  "Laundry",
  "CCTV",
  "Housekeeping",
  "Power backup",
],
details: {
  food: "Breakfast, lunch & dinner included",
  security: "24/7 security & CCTV",
  deposit: "1 month security deposit",
  rules: "No smoking • No alcohol • Visitors allowed",
},
details: {
  food: "Homely vegetarian meals available",
  security: "24/7 security & CCTV surveillance",
  deposit: "₹8,000 refundable deposit",
  rules: "No smoking • Quiet hours after 10:30 PM",
},
    image:
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
gallery: [
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=90",
],
    rooms: [
      {
        id: "village-double",
        type: "Double",
        shortLabel: "2 sharing",
        price: 9000,
      },
      {
        id: "village-triple",
        type: "Triple",
        shortLabel: "3 sharing",
        price: 7600,
      },
      {
        id: "village-four",
        type: "Four Sharing",
        shortLabel: "4 sharing",
        price: 6800,
      },
      {
        id: "village-six",
        type: "Six Sharing",
        shortLabel: "6 sharing",
        price: 5500,
      },
    ],
  },

  {
   id: 4,
   
name: "Campus Comfort PG",
type: "PG",
location: "Electronic City, Bengaluru",
college: "PES University",
latitude: 12.8458,
longitude: 77.6600,
distanceFromCollege: 1.4,
rating: 4.5,
reviews: 73,
availability: "5 rooms left",
tag: "BUDGET",
amenities: [
  "Wi-Fi",
  "Food",
  "AC",
  "CCTV",
  "Parking",
  "Power backup",
],
details: {
  food: "Breakfast & dinner available",
  security: "CCTV surveillance & secure entry",
  deposit: "₹7,000 refundable deposit",
  rules: "Visitors allowed • No smoking inside rooms",
},
    image:
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=85",
gallery: [
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=90",
],
    rooms: [
      {
        id: "campus-double",
        type: "Double",
        shortLabel: "2 sharing",
        price: 7800,
      },
      {
        id: "campus-triple",
        type: "Triple",
        shortLabel: "3 sharing",
        price: 6800,
      },
      {
        id: "campus-four",
        type: "Four Sharing",
        shortLabel: "4 sharing",
        price: 6100,
      },
      {
        id: "campus-six",
        type: "Six Sharing",
        shortLabel: "6 sharing",
        price: 5200,
      },
    ],
  },

  {
    id: 5,
name: "Olive Co-Living",
type: "Co-living",
location: "Indiranagar, Bengaluru",
college: "Christ University",
latitude: 12.8458,
longitude: 77.6600,
distanceFromCollege: 5.1,
rating: 4.9,
reviews: 156,
availability: "Available now",
tag: "TOP RATED",
amenities: [
  "Wi-Fi",
  "AC",
  "Food",
  "Gym",
  "Laundry",
  "Housekeeping",
],
details: {
  food: "Breakfast, lunch & dinner included",
  security: "24/7 security & smart access",
  deposit: "₹15,000 refundable deposit",
  rules: "Visitors allowed • No smoking • No alcohol",
},
    image:
  "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&q=85",
gallery: [
  "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=90",
],
    rooms: [
      {
        id: "olive-single",
        type: "Single",
        shortLabel: "1 sharing",
        price: 15500,
      },
      {
        id: "olive-double",
        type: "Double",
        shortLabel: "2 sharing",
        price: 11500,
      },
    ],
  },

  {
    id: 6,
    
name: "NestAway Student Homes",
type: "Hostel",
location: "Marathahalli, Bengaluru",
college: "PES University",
latitude: 12.9568,
longitude: 77.7010,
distanceFromCollege: 4.7,
rating: 4.6,
reviews: 112,
availability: "2 rooms left",
tag: "NEW",
amenities: [
  "Wi-Fi",
  "Food",
  "Laundry",
  "CCTV",
  "Housekeeping",
  "Power backup",
],
details: {
  food: "Breakfast & dinner included",
  security: "24/7 security & CCTV",
  deposit: "₹9,000 refundable deposit",
  rules: "No smoking • Visitors allowed until 9 PM",
},
    image:
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85",
gallery: [
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=90",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=90",
],
    rooms: [
      {
        id: "nestaway-single",
        type: "Single",
        shortLabel: "1 sharing",
        price: 11000,
      },
      {
        id: "nestaway-double",
        type: "Double",
        shortLabel: "2 sharing",
        price: 8500,
      },
      {
        id: "nestaway-triple",
        type: "Triple",
        shortLabel: "3 sharing",
        price: 7500,
      },
      {
        id: "nestaway-four",
        type: "Four Sharing",
        shortLabel: "4 sharing",
        price: 6500,
      },
    ],
  },
];


const colleges = [
  {
    id: 1,
    

    name: "Christ University",
    city: "Bengaluru",
  },
  {
    id: 2,
    name: "PES University",
    city: "Bengaluru",
  },
  {
    id: 3,
    
    name: "RV College of Engineering",
    city: "Bengaluru",
  },
  {
    id: 4,
    name: "Galgotias University",
    city: "Greater Noida",
  },
  {
    id: 5,
    
    name: "Amity University",
    city: "Noida",
  },
];

const exploreFilters = [
  "All stays",
  "PG",
  "Hostel",
  "Co-living",
  "Under ₹8k",
];

const distanceFilters = [
  "All distances",
  "Within 1 km",
  "Within 3 km",
  "Within 5 km",
];


const normalizePropertyFromApi = (apiProperty) => {
  const demoProperty = demoProperties.find(
    (property) => property.id === apiProperty.id
  );

  const typeMap = {
    PG: "PG",
    HOSTEL: "Hostel",
    CO_LIVING: "Co-living",
  };

  const verificationStatus =
    apiProperty.verification_status || "PENDING";

  const isVerified =
    verificationStatus === "VERIFIED";

 

  const normalizedRooms = Array.isArray(apiProperty.rooms)
    ? apiProperty.rooms.map((room) => ({
        id: room.id,

        type: room.room_type
          .replace(" Sharing", "")
          .replace(" Room", ""),

        shortLabel:
          room.room_type === "Single Room"
            ? "1 sharing"
            : room.room_type === "Double Sharing"
              ? "2 sharing"
              : room.room_type === "Triple Sharing"
                ? "3 sharing"
                : room.room_type,

        price: Number(room.price),

        totalBeds: room.total_beds,

        availableBeds: room.available_beds,

        hasAC: room.has_ac,
      }))
    : [];

  const normalizedAmenities = Array.isArray(
    apiProperty.amenities
  )
    ? apiProperty.amenities.map((amenity) =>
        amenity.name === "Power Backup"
          ? "Power backup"
          : amenity.name
      )
    : [];

    const normalizedDetails = {
  food:
    apiProperty.food_details ||
    apiProperty.foodDetails ||
    demoProperty?.details?.food ||
    "Information unavailable",

  security:
    apiProperty.security_details ||
    apiProperty.securityDetails ||
    demoProperty?.details?.security ||
    "Information unavailable",

  deposit:
    apiProperty.security_deposit !== null &&
    apiProperty.security_deposit !== undefined
      ? `₹${Number(
          apiProperty.security_deposit
        ).toLocaleString("en-IN")} refundable deposit`
      : demoProperty?.details?.deposit ||
        "Information unavailable",

  rules:
    apiProperty.house_rules ||
    apiProperty.houseRules ||
    demoProperty?.details?.rules ||
    "Information unavailable",
};

  const normalizedImages = Array.isArray(
    apiProperty.images
  )
    ? [...apiProperty.images].sort((a, b) => {
        if (a.is_primary !== b.is_primary) {
          return a.is_primary ? -1 : 1;
        }

        return (
          Number(a.display_order || 0) -
          Number(b.display_order || 0)
        );
      })
    : [];

  const primaryImage =
    normalizedImages.find(
      (image) => image.is_primary
    ) ||
    normalizedImages[0] ||
    null;

  return {
    /*
     * Demo properties ke liye existing UI data preserve rahega.
     * Real/new DB properties ko fake demo metadata nahi milega.
     */
    ...(demoProperty || {}),

    id: apiProperty.id,

    ownerId: Number(apiProperty.owner_id),

    collegeId: Number(apiProperty.college_id),

    name: apiProperty.name,

    type:
      typeMap[apiProperty.type] || apiProperty.type,

    description: apiProperty.description || "",

    address: apiProperty.address || "",

    city: apiProperty.city || "",

    state: apiProperty.state || "",

    location:
      apiProperty.address && apiProperty.city
        ? `${apiProperty.address}, ${apiProperty.city}`
        : apiProperty.city ||
          apiProperty.address ||
          "",

    college: apiProperty.college_name || "",

    collegeName:
      apiProperty.college_name || "",

    latitude:
      apiProperty.latitude !== null &&
      apiProperty.latitude !== undefined
        ? Number(apiProperty.latitude)
        : null,

    longitude:
      apiProperty.longitude !== null &&
      apiProperty.longitude !== undefined
        ? Number(apiProperty.longitude)
        : null,

    distanceFromCollege:
      apiProperty.distance_km !== null &&
      apiProperty.distance_km !== undefined
        ? Number(apiProperty.distance_km)
        : null,

    gender:
      apiProperty.gender || "UNISEX",

    securityDeposit:
      apiProperty.security_deposit !== null &&
      apiProperty.security_deposit !== undefined
        ? Number(apiProperty.security_deposit)
        : null,

    availabilityStatus:
      apiProperty.availability_status ||
      "AVAILABLE",

    availability:
      apiProperty.availability_status ===
      "AVAILABLE"
        ? "Available now"
        : apiProperty.availability_status ===
            "LIMITED"
          ? "Limited availability"
          : "Currently full",

    verificationStatus,

    /*
     * Only VERIFIED properties get verified status.
     * New properties remain pending.
     */
    verified: isVerified,

    /*
     * Cloudinary property images.
     *
     * Primary image card par show hogi.
     * Saari images gallery ke liye available rahengi.
     */
    image:
      primaryImage?.image_url ||
      demoProperty?.image ||
      null,

    gallery:
      normalizedImages.length > 0
        ? normalizedImages.map(
            (image) => image.image_url
          )
        : demoProperty?.gallery || [],

    images: normalizedImages,

    /*
     * Demo properties can keep their existing
     * rating/review data.
     * New properties start with no reviews.
     */
    rating: demoProperty?.rating ?? null,

    reviews: demoProperty?.reviews ?? 0,

    /*
     * Popular badge sirf demo property ke
     * existing data se aayega.
     */
    tag: demoProperty?.tag ?? null,

    isPopular:
      demoProperty?.isPopular ?? false,

    rooms: normalizedRooms,

    amenities: normalizedAmenities,

details: normalizedDetails,

contactNumber:
  apiProperty.contact_number ||
  apiProperty.contactNumber ||
  demoProperty?.contactNumber ||
  "",
  };
};

function App() {
 const [properties, setProperties] = useState(demoProperties);
const [loadingProperties, setLoadingProperties] = useState(false);
const [propertiesError, setPropertiesError] = useState("");
const [propertiesRefreshKey, setPropertiesRefreshKey] = useState(0);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoadingProperties(true);
        setPropertiesError("");

        const response = await fetch(
          "https://thebluekey-api.onrender.com/api/properties"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch properties");
        }

        const data = await response.json();
        console.log("PROPERTY API DATA:", data.properties);

        if (!data.success) {
          throw new Error("Backend returned an error");
        }

        const normalizedProperties = data.properties.map(
          normalizePropertyFromApi
        );

        setProperties(normalizedProperties);
      } catch (error) {
        console.error("Failed to load properties:", error);
        setPropertiesError(
          "Unable to load properties from server."
        );
      } finally {
        setLoadingProperties(false);
      }
    };

    fetchProperties();
  }, [propertiesRefreshKey]);


  const [activeFilter, setActiveFilter] = useState("All stays");
const [activeDistanceFilter, setActiveDistanceFilter] = useState("All distances");
const [savedProperties, setSavedProperties] = useState([]);
const [showSavedStays, setShowSavedStays] = useState(false);
const [compareProperties, setCompareProperties] = useState([]);

  const [sortOptions, setSortOptions] = useState([
  "nearest",
]);
const [searchQuery, setSearchQuery] = useState("");


const [selectedStayType, setSelectedStayType] = useState("");

const [activeSearch, setActiveSearch] = useState("");

useEffect(() => {
  const searchColleges = async () => {
    const query = searchQuery.trim();

    if (!query) {
      setCollegeSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `https://thebluekey-api.onrender.com/api/colleges?search=${encodeURIComponent(
          query
        )}`
      );

      if (!response.ok) {
        throw new Error("Failed to search colleges");
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error("Backend returned an error");
      }

      setCollegeSuggestions(data.colleges);
    } catch (error) {
      console.error(
        "Failed to search colleges:",
        error
      );

      setCollegeSuggestions([]);
    }
  };

  searchColleges();
}, [searchQuery]);

const fetchPropertiesByCollege = async (collegeId) => {
  try {
    setLoadingProperties(true);
    setPropertiesError("");

    const response = await fetch(
      `https://thebluekey-api.onrender.com/api/properties?collegeId=${collegeId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch properties");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error("Backend returned an error");
    }

    const normalizedProperties = data.properties.map(
      normalizePropertyFromApi
    );

    setProperties(normalizedProperties);
  } catch (error) {
    console.error(
      "Failed to load college properties:",
      error
    );

    setPropertiesError(
      "Unable to load properties for this college."
    );
  } finally {
    setLoadingProperties(false);
  }
};

const [selectedCollege, setSelectedCollege] = useState(null);

const [showCollegeSuggestions, setShowCollegeSuggestions] =
  useState(false);

const [selectedProperty, setSelectedProperty] = useState(null);
const [showPropertyDetails, setShowPropertyDetails] = useState(false);

const [showPropertyMap, setShowPropertyMap] = useState(false);

const [selectedGalleryImage, setSelectedGalleryImage] = useState(0);
const [showOwnerContact, setShowOwnerContact] = useState(false);
const [showComparePanel, setShowComparePanel] = useState(false);
const [showAuthModal, setShowAuthModal] = useState(false);
const [authMode, setAuthMode] = useState("login");
const [authLoading, setAuthLoading] = useState(false);
const [authError, setAuthError] = useState("");
const [authMessage, setAuthMessage] = useState("");
const [isLoggedIn, setIsLoggedIn] = useState(
  Boolean(localStorage.getItem("findYourHostelToken"))
);

const [currentUser, setCurrentUser] = useState(() => {
  const savedUser = localStorage.getItem("findYourHostelUser");

  try {
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
});
const [showAddProperty, setShowAddProperty] = useState(false);
const [showOwnerDashboard, setShowOwnerDashboard] = useState(false);
const [showMyProperties, setShowMyProperties] = useState(false);
const [propertyToEdit, setPropertyToEdit] = useState(null);
const [propertyToDelete, setPropertyToDelete] = useState(null);
const [deleteLoading, setDeleteLoading] = useState(false);
const [deleteError, setDeleteError] = useState("");
const [myProperties, setMyProperties] = useState([]);
const [myPropertiesLoading, setMyPropertiesLoading] = useState(false);

useEffect(() => {
  if (isLoggedIn && showOwnerDashboard) {
    fetchMyProperties();
  }
}, [isLoggedIn, showOwnerDashboard]);

const featuredProperty = properties[0];




 const [collegeSuggestions, setCollegeSuggestions] = useState([]);

  const filteredProperties = properties.filter((property) => {
    const query = activeSearch.trim().toLowerCase();

    const matchesSearch =
  query === "" ||
  property.name.toLowerCase().includes(query) ||
  property.location.toLowerCase().includes(query) ||
  property.type.toLowerCase().includes(query) ||
  property.college.toLowerCase().includes(query);

    const matchesStayType =
      selectedStayType === "" ||
      property.type === selectedStayType;

      const matchesCollege =
  selectedCollege === null ||
  property.college === selectedCollege.name;

const matchesDistance =
  activeDistanceFilter === "All distances"
   ||
  (activeDistanceFilter === "Within 1 km"
    ? property.distanceFromCollege <= 1
    : activeDistanceFilter === "Within 3 km"
      ? property.distanceFromCollege <= 3
      : property.distanceFromCollege <= 5);

const matchesExploreFilter =
      activeFilter === "All stays" ||
      (activeFilter === "Under ₹8k"
        ? property.rooms.some((room) => room.price <= 8000)
        : property.type === activeFilter);

   return (
  matchesSearch &&
  matchesStayType &&
  matchesCollege &&
  matchesDistance &&
  matchesExploreFilter
);
  });

  const getMinimumPrice = (property) => {
  const prices = property.rooms
    .map((room) => room.price)
    .filter((price) => Number.isFinite(price));

  return prices.length > 0 ? Math.min(...prices) : Infinity;
};

const sortedProperties = [...filteredProperties].sort(
  (a, b) => {
    for (const option of sortOptions) {
      if (option === "nearest") {
        const distanceDifference =
          a.distanceFromCollege - b.distanceFromCollege;

        if (distanceDifference !== 0) {
          return distanceDifference;
        }
      }

      if (option === "lowestPrice") {
        const priceDifference =
          getMinimumPrice(a) - getMinimumPrice(b);

        if (priceDifference !== 0) {
          return priceDifference;
        }
      }

      if (option === "highestRated") {
        const ratingDifference =
          b.rating - a.rating;

        if (ratingDifference !== 0) {
          return ratingDifference;
        }
      }
    }

    return 0;
  }
);

  const handleCollegeSelect = (college) => {
  setSelectedCollege(college);

  setSearchQuery(college.name);

  setActiveSearch(college.name);

  setShowCollegeSuggestions(false);

  setActiveFilter("All stays");
  setActiveDistanceFilter("All distances");

  fetchPropertiesByCollege(college.id);

  setTimeout(() => {
    document
      .getElementById("explore")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }, 50);
};

  const handleSearch = async (event) => {
  event.preventDefault();

  const query = searchQuery.trim();

  if (!query) {
    return;
  }

  try {
    setActiveSearch(query);
    setActiveFilter("All stays");
    setActiveDistanceFilter("All distances");

    setLoadingProperties(true);
    setPropertiesError("");

    const response = await fetch(
      `https://thebluekey-api.onrender.com/api/properties?search=${encodeURIComponent(
        query
      )}`
    );

    if (!response.ok) {
      throw new Error("Failed to search properties");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error("Backend returned an error");
    }

    const normalizedProperties = data.properties.map(
      normalizePropertyFromApi
    );

    setProperties(normalizedProperties);

    setTimeout(() => {
      document
        .getElementById("explore")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  } catch (error) {
    console.error(
      "Failed to search properties:",
      error
    );

    setPropertiesError(
      "Unable to search properties right now."
    );
  } finally {
    setLoadingProperties(false);
  }
};

useEffect(() => {
  if (isLoggedIn) {
    fetchMyProperties();
  } else {
    setMyProperties([]);
  }
}, [isLoggedIn]);

 const handleLogin = () => {
  setAuthMode("login");
  setAuthError("");
  setAuthMessage("");
  setShowAuthModal(true);
};

const handleSignup = () => {
  setAuthMode("signup");
  setAuthError("");
  setAuthMessage("");
  setShowAuthModal(true);
};

const handleAuthSubmit = async (event) => {
  event.preventDefault();

  setAuthError("");
  setAuthMessage("");
  setAuthLoading(true);

  const formData = new FormData(event.currentTarget);

  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim();
  const password = formData.get("password");
  const phone = formData.get("phone")?.trim();

  try {
    const isSignup = authMode === "signup";

    const requestBody = isSignup
      ? {
          name,
          email,
          password,
          phone,
        }
      : {
          email,
          password,
        };

    const response = await fetch(
      `https://thebluekey-api.onrender.com/api/auth/${
        isSignup ? "signup" : "login"
      }`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
          (isSignup
            ? "Unable to create account"
            : "Unable to login")
      );
    }

    localStorage.setItem(
      "findYourHostelToken",
      data.token
    );

    localStorage.setItem(
      "findYourHostelUser",
      JSON.stringify(data.user)
    );

    setCurrentUser(data.user);
    setIsLoggedIn(true);

    setAuthMessage(
      isSignup
        ? "Account created successfully!"
        : "Login successful!"
    );

    setTimeout(() => {
      setShowAuthModal(false);
      setAuthError("");
      setAuthMessage("");
    }, 900);
  } catch (error) {
    console.error("Authentication failed:", error);

    setAuthError(
      error.message ||
        "Something went wrong. Please try again."
    );
  } finally {
    setAuthLoading(false);
  }
};

const handleDeleteProperty = async (property) => {
  const token = localStorage.getItem("findYourHostelToken");

  if (!token) {
    handleLogin();
    return;
  }

  setPropertyToDelete(property);
  setDeleteError("");
};

const fetchMyProperties = async () => {
  const token = localStorage.getItem("findYourHostelToken");

  if (!token) {
    setMyProperties([]);
    return;
  }

  setMyPropertiesLoading(true);

  try {
    const response = await fetch(
      "https://thebluekey-api.onrender.com/api/my-properties",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to fetch your properties"
      );
    }

    setMyProperties(data.properties || []);
  } catch (error) {
    console.error(
      "Failed to fetch my properties:",
      error
    );

    setMyProperties([]);
  } finally {
    setMyPropertiesLoading(false);
  }
};

const handleLogout = () => {
  localStorage.removeItem("findYourHostelToken");
  localStorage.removeItem("findYourHostelUser");

  setCurrentUser(null);
  setIsLoggedIn(false);
};
// =========================================================
// =========================================================



const handleViewDetails = (property) => {
  setSelectedProperty(property);
  setSelectedGalleryImage(0);
  setShowPropertyDetails(true);
};

const handleViewMap = (property) => {
  setSelectedProperty(property);
  setShowPropertyMap(true);
};

 const handleFilter = async (filter) => {
  try {
    setActiveFilter(filter);
    setLoadingProperties(true);
    setPropertiesError("");

    const params = new URLSearchParams();

    // Selected college preserve karo
    if (selectedCollege) {
      params.append("collegeId", selectedCollege.id);
    }

    // Active search preserve karo
    if (activeSearch.trim()) {
      params.append("search", activeSearch.trim());
    }

    // Stay type / budget filter
    if (
      filter === "PG" ||
      filter === "Hostel" ||
      filter === "Co-living"
    ) {
      const typeMap = {
        PG: "PG",
        Hostel: "HOSTEL",
        "Co-living": "CO_LIVING",
      };
      

      params.append("type", typeMap[filter]);
    }

    if (filter === "Under ₹8k") {
      params.append("maxPrice", "8000");
    }

    // Existing distance filter preserve karo
    const distanceMap = {
      "Within 1 km": 1,
      "Within 3 km": 3,
      "Within 5 km": 5,
    };

    if (distanceMap[activeDistanceFilter]) {
      params.append(
        "maxDistance",
        distanceMap[activeDistanceFilter]
      );
    }

    const queryString = params.toString();

    const response = await fetch(
      `https://thebluekey-api.onrender.com/api/properties${
        queryString ? `?${queryString}` : ""
      }`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch filtered properties");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error("Backend returned an error");
    }

    const normalizedProperties = data.properties.map(
      normalizePropertyFromApi
    );

    setProperties(normalizedProperties);
  } catch (error) {
    console.error(
      "Failed to load filtered properties:",
      error
    );

    setPropertiesError(
      "Unable to load filtered properties."
    );
  } finally {
    setLoadingProperties(false);
  }
};
const handleDistanceFilter = async (filter) => {
  try {
    setActiveDistanceFilter(filter);
    setLoadingProperties(true);
    setPropertiesError("");

    const params = new URLSearchParams();

    // Selected college preserve karo
    if (selectedCollege) {
      params.append("collegeId", selectedCollege.id);
    }

    // Active search preserve karo
    if (activeSearch.trim()) {
      params.append("search", activeSearch.trim());
    }

    // Existing stay-type / budget filter preserve karo
    if (
      activeFilter === "PG" ||
      activeFilter === "Hostel" ||
      activeFilter === "Co-living"
    ) {
      const typeMap = {
        PG: "PG",
        Hostel: "HOSTEL",
        "Co-living": "CO_LIVING",
      };

      params.append("type", typeMap[activeFilter]);
    }

    if (activeFilter === "Under ₹8k") {
      params.append("maxPrice", "8000");
    }

    // New distance filter
    const distanceMap = {
      "Within 1 km": 1,
      "Within 3 km": 3,
      "Within 5 km": 5,
    };

    if (distanceMap[filter]) {
      params.append(
        "maxDistance",
        distanceMap[filter]
      );
    }

    const queryString = params.toString();

    const response = await fetch(
      `https://thebluekey-api.onrender.com/api/properties${
        queryString ? `?${queryString}` : ""
      }`
    );

    if (!response.ok) {
      throw new Error(
        "Failed to fetch distance-filtered properties"
      );
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error("Backend returned an error");
    }

    const normalizedProperties = data.properties.map(
      normalizePropertyFromApi
    );

    setProperties(normalizedProperties);
  } catch (error) {
    console.error(
      "Failed to load distance-filtered properties:",
      error
    );

    setPropertiesError(
      "Unable to load filtered properties."
    );
  } finally {
    setLoadingProperties(false);
  }
};

const handleViewAll = () => {
  setActiveFilter("All stays");
};

const toggleSortOption = (option) => {
  setSortOptions((currentOptions) => {
    if (currentOptions.includes(option)) {
      return currentOptions.filter(
        (currentOption) => currentOption !== option
      );
    }

    return [...currentOptions, option];
  });
};

const toggleSavedProperty = (property) => {
  if (!isLoggedIn) {
    handleLogin();
    return;
  }

  setSavedProperties((currentSavedProperties) => {
    const isAlreadySaved = currentSavedProperties.some(
      (savedProperty) => savedProperty.id === property.id
    );

    if (isAlreadySaved) {
      return currentSavedProperties.filter(
        (savedProperty) => savedProperty.id !== property.id
      );
    }

    return [...currentSavedProperties, property];
  });
};
const toggleCompareProperty = (property) => {
  setCompareProperties((currentProperties) => {
    const isAlreadyAdded = currentProperties.some(
      (compareProperty) => compareProperty.id === property.id
    );

    if (isAlreadyAdded) {
      return currentProperties.filter(
        (compareProperty) => compareProperty.id !== property.id
      );
    }

    if (currentProperties.length >= 3) {
      return currentProperties;
    }

    return [...currentProperties, property];
  });
};

  return (
    <main className="app-shell">
      {showAddProperty && (
  <div className="add-property-overlay">
    <div className="add-property-overlay-inner">
      <button
        type="button"
        className="add-property-back"
        onClick={() => setShowAddProperty(false)}
      >
        ← Back to Explore
      </button>

     <AddProperty
  propertyToEdit={propertyToEdit}
  onClose={() => {
    setShowAddProperty(false);
    setPropertyToEdit(null);

    setPropertiesRefreshKey(
      (currentKey) => currentKey + 1
    );

    if (isLoggedIn) {
      fetchMyProperties();
    }
  }}
/>
    </div>
  </div>
)}
      {/* NAVIGATION */}
           {/* STICKY HEADER */}
      <header className="tbk-header">
        <div className="tbk-wrap tbk-nav">
          <a href="/" className="tbk-brand" aria-label="TheBlueKey home">
  <img
    src="/thebluekey-logo.webp"
    alt="TheBlueKey"
    className="tbk-brand-logo"
  />
  <span>
    TheBlue<b>Key</b>
  </span>
</a>


          <nav className="tbk-links" aria-label="Primary">
            <a href="#explore" onClick={() => handleFilter("Hostel")}>
              Hostels
            </a>
            <a href="#explore" onClick={() => handleFilter("PG")}>
              PGs
            </a>
            <a href="#explore" onClick={() => handleFilter("Co-living")}>
              Co-living
            </a>
            <a href="#how-it-works">How it works</a>
            <a href="#owners">For owners</a>
          </nav>

          <div className="tbk-nav-cta">
            <button
              type="button"
              className="tbk-btn tbk-btn-ghost"
              onClick={() => {
                if (!isLoggedIn) {
                  handleLogin();
                  return;
                }
                setShowSavedStays(true);
              }}
            >
              <Heart
                size={16}
                fill={savedProperties.length > 0 ? "currentColor" : "none"}
              />
              <span>Saved</span>
              {savedProperties.length > 0 && (
                <span className="tbk-badge-count">
                  {savedProperties.length}
                </span>
              )}
            </button>

            {isLoggedIn ? (
              <>
                <button
                  type="button"
                  className="tbk-btn tbk-btn-ghost"
                  onClick={() => setShowOwnerDashboard(true)}
                >
                  {currentUser?.name || "Dashboard"}
                </button>
                <button
                  type="button"
                  className="tbk-btn tbk-btn-outline"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </>
            ) : (
              <button
                type="button"
                className="tbk-btn tbk-btn-ghost"
                onClick={handleLogin}
              >
                Log in
              </button>
            )}

            <button
              type="button"
              className="tbk-btn tbk-btn-primary"
              onClick={() => {
                if (!isLoggedIn) {
                  handleLogin();
                  return;
                }
                setShowAddProperty(true);
              }}
            >
              List property
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="tbk-hero">
        <div className="tbk-wrap tbk-hero-grid">
          <div>
            <span className="tbk-eyebrow">
              <BadgeCheck size={15} /> 2,500+ verified stays across top colleges
            </span>

            <h1>
              Your next room is <em>one key</em> away.
            </h1>

            <p className="tbk-lead">
              Search verified hostels, PGs and co-living spaces near your
              college or office. Real photos, honest pricing, zero brokerage.
            </p>

            {/* FLOATING PILL SEARCH BAR */}
            <form className="tbk-search" role="search" onSubmit={handleSearch}>
              <div className="tbk-field">
                <label htmlFor="location">
                  <MapPin size={13} /> Location
                </label>
                <input
                  id="location"
                  type="text"
                  placeholder="Area, college or city"
                  value={searchQuery}
                  autoComplete="off"
                  onFocus={() => {
                    if (searchQuery.trim()) setShowCollegeSuggestions(true);
                  }}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedCollege(null);
                    setShowCollegeSuggestions(true);
                  }}
                />

                {showCollegeSuggestions && collegeSuggestions.length > 0 && (
                  <div className="tbk-suggestions">
                    {collegeSuggestions.map((college) => (
                      <button
                        key={college.id}
                        type="button"
                        className="tbk-suggestion-item"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          handleCollegeSelect(college);
                        }}
                      >
                        <GraduationCap size={18} />
                        <div>
                          <strong>{college.name}</strong>
                          <small>{college.city}</small>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <span className="tbk-divider" aria-hidden="true" />

              <div className="tbk-field">
                <label htmlFor="stay-type">
                  <Building2 size={13} /> Stay type
                </label>
                <select
                  id="stay-type"
                  value={selectedStayType}
                  onChange={(e) => setSelectedStayType(e.target.value)}
                >
                  <option value="">Any type</option>
                  <option value="PG">PG</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Co-living">Co-living</option>
                </select>
              </div>

              <span className="tbk-divider" aria-hidden="true" />

              <div className="tbk-field">
                <label htmlFor="budget-select">
                  <Wallet size={13} /> Budget
                </label>
                <select
                  id="budget-select"
                  value={
                    activeFilter === "Under ₹8k" ? "Under ₹8k" : "All stays"
                  }
                  onChange={(e) => handleFilter(e.target.value)}
                >
                  <option value="All stays">Any budget</option>
                  <option value="Under ₹8k">Under ₹8k</option>
                </select>
              </div>

              <button type="submit" className="tbk-btn tbk-btn-primary">
                <Search size={16} /> Search
              </button>
            </form>

            <div className="tbk-trust">
              <span>
                <ShieldCheck size={15} /> Physically verified
              </span>
              <span>
                <Ban size={15} /> No brokerage
              </span>
              <span>
                <CalendarCheck size={15} /> Free site visits
              </span>
            </div>
          </div>

          <div className="tbk-hero-visual" aria-hidden="true">
            <img
              src={
                featuredProperty?.image ||
                "https://unsplash.com"
              }
              alt=""
            />
            <div className="tbk-float-card tbk-fc-top">
              <div className="tbk-fc-icon">
                <Star size={18} />
              </div>
              <div>
                <strong>4.8 avg rating</strong>
                <small>from 52k residents</small>
              </div>
            </div>
            <div className="tbk-float-card tbk-fc-bottom">
              <div className="tbk-fc-icon">
                <KeyRound size={18} />
              </div>
              <div>
                <strong>Move in tomorrow</strong>
                <small>Instant booking available</small>
              </div>
            </div>
          </div>
        </div>
      </section>


                    {/* EXPLORE & LISTINGS SECTION */}
      <section className="tbk-section" id="explore">
        <div className="tbk-wrap">
          <div className="tbk-toolbar">
            <div className="tbk-toolbar-top">
              <div>
                <h2>
                  {selectedCollege
                    ? `Stays near ${selectedCollege.name}`
                    : "Stays near you"}
                </h2>
                <p className="tbk-count" aria-live="polite">
                  {loadingProperties
                    ? "Loading stays..."
                    : `${filteredProperties.length} verified ${
                        filteredProperties.length === 1 ? "stay" : "stays"
                      } available`}
                </p>
              </div>

              <div className="tbk-sort">
                <span>Prioritize:</span>
                <button
                  type="button"
                  className={`tbk-chip ${
                    sortOptions.includes("nearest") ? "active" : ""
                  }`}
                  onClick={() => toggleSortOption("nearest")}
                >
                  Nearest
                </button>
                <button
                  type="button"
                  className={`tbk-chip ${
                    sortOptions.includes("lowestPrice") ? "active" : ""
                  }`}
                  onClick={() => toggleSortOption("lowestPrice")}
                >
                  Lowest price
                </button>
                <button
                  type="button"
                  className={`tbk-chip ${
                    sortOptions.includes("highestRating") ? "active" : ""
                  }`}
                  onClick={() => toggleSortOption("highestRating")}
                >
                  Top rated
                </button>
              </div>
            </div>

            <div className="tbk-chips">
              {exploreFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`tbk-chip ${
                    activeFilter === filter ? "active" : ""
                  }`}
                  onClick={() => handleFilter(filter)}
                >
                  {filter}
                </button>
              ))}

              {selectedCollege &&
                distanceFilters.map((dFilter) => (
                  <button
                    key={dFilter}
                    type="button"
                    className={`tbk-chip ${
                      activeDistanceFilter === dFilter ? "active" : ""
                    }`}
                    onClick={() => handleDistanceFilter(dFilter)}
                  >
                    <MapPin size={14} /> {dFilter}
                  </button>
                ))}
            </div>
          </div>

          {propertiesError && (
            <div className="form-error" style={{ marginBottom: 20 }}>
              {propertiesError}
            </div>
          )}

          {filteredProperties.length > 0 ? (
            <div className="tbk-grid">
              {sortedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onViewDetails={handleViewDetails}
                  onViewMap={handleViewMap}
                  isSaved={savedProperties.some((p) => p.id === property.id)}
                  onToggleSave={toggleSavedProperty}
                  isCompared={compareProperties.some(
                    (p) => p.id === property.id
                  )}
                  onToggleCompare={toggleCompareProperty}
                />
              ))}
            </div>
          ) : (
            <div className="tbk-empty">
              <SearchX size={30} />
              <strong>No stays match these filters</strong>
              <p>Try widening your budget or clicking "All stays".</p>
              <button
                type="button"
                className="tbk-btn tbk-btn-primary"
                style={{ marginTop: 14 }}
                onClick={handleViewAll}
              >
                Show all stays
              </button>
            </div>
          )}

          {/* HOW IT WORKS */}
          <div className="tbk-how-section" id="how-it-works">
            <div className="tbk-how-head">
              <span>HOW IT WORKS</span>
              <h2>Finding your stay shouldn&apos;t be hard.</h2>
            </div>

            <div className="tbk-how-grid">
              <div
                className="tbk-how-card"
                onClick={() => document.getElementById("location")?.focus()}
              >
                <span className="tbk-how-num">01</span>
                <h3>Choose your college</h3>
                <p>
                  Search your college or preferred neighbourhood and instantly
                  explore nearby verified stays.
                </p>
              </div>

              <div
                className="tbk-how-card"
                onClick={() =>
                  document
                    .getElementById("explore")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span className="tbk-how-num">02</span>
                <h3>Compare your options</h3>
                <p>
                  Compare rent, amenities, ratings, distance, food and rules
                  side-by-side before deciding.
                </p>
              </div>

              <div
                className="tbk-how-card"
                onClick={() =>
                  document
                    .getElementById("explore")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span className="tbk-how-num">03</span>
                <h3>Connect directly with owners</h3>
                <p>
                  Shortlist your favourites and call the property owner
                  directly with zero brokerage.
                </p>
              </div>
            </div>
          </div>

          {/* OWNER CTA BAND */}
          <div className="tbk-band" id="owners">
            <div>
              <h3>Own a hostel or PG? Fill your beds faster.</h3>
              <p>
                List for free, get verified quickly, and reach thousands of
                students looking for accommodation every day.
              </p>
            </div>
            <button
              type="button"
              className="tbk-btn tbk-btn-primary"
              onClick={() => {
                if (!isLoggedIn) {
                  handleLogin();
                  return;
                }
                setShowAddProperty(true);
              }}
            >
              <Plus size={16} /> List your property
            </button>
          </div>
        </div>
      </section>

      <footer className="tbk-footer">
        <div className="tbk-wrap">
          <span>© 2026 TheBlueKey. Stays you can trust.</span>
          <span>Greater Noida · Noida · Delhi · Bengaluru · Pune · Mumbai</span>
        </div>
      </footer>



    {showPropertyDetails && selectedProperty && (
  <div className="property-modal-overlay">
    <div className="property-modal">
      <button
        type="button"
        className="property-modal-close"
        onClick={() => setShowPropertyDetails(false)}
        aria-label="Close property details"
      >
        ×
      </button>

      <div className="property-modal-gallery">
  <div
    className="property-modal-image"
    style={{
      backgroundImage: `url(${
        selectedProperty.gallery?.[selectedGalleryImage] ||
        selectedProperty.image
      })`,
    }}
  >
    {selectedProperty.gallery?.length > 1 && (
      <>
        <button
          type="button"
          className="gallery-arrow gallery-arrow-left"
          onClick={() =>
            setSelectedGalleryImage((currentIndex) =>
              Math.max(currentIndex - 1, 0)
            )
          }
          disabled={selectedGalleryImage === 0}
          aria-label="Previous photo"
        >
          ←
        </button>

        <button
          type="button"
          className="gallery-arrow gallery-arrow-right"
          onClick={() =>
            setSelectedGalleryImage((currentIndex) =>
              Math.min(
                currentIndex + 1,
                selectedProperty.gallery.length - 1
              )
            )
          }
          disabled={
            selectedGalleryImage ===
            selectedProperty.gallery.length - 1
          }
          aria-label="Next photo"
        >
          →
        </button>

        

        <div className="gallery-counter">
          {selectedGalleryImage + 1} /{" "}
          {selectedProperty.gallery.length}
        </div>
      </>
    )}
  </div>

  {selectedProperty.gallery?.length > 1 && (
    <div className="property-modal-thumbnails">
      {selectedProperty.gallery.map((image, index) => (
        <button
          key={image}
          type="button"
          className={`property-modal-thumbnail ${
            selectedGalleryImage === index ? "active" : ""
          }`}
          onClick={() => setSelectedGalleryImage(index)}
          aria-label={`View property photo ${index + 1}`}
        >
          <img
            src={image}
            alt={`${selectedProperty.name} photo ${index + 1}`}
          />
        </button>
      ))}
    </div>
  )}
</div>

      <div className="property-modal-content">
        <div className="property-modal-top">
          <div>
            <span className="property-modal-tag">
              {selectedProperty.tag}
            </span>

            <h2>{selectedProperty.name}</h2>

            <p className="property-modal-location">
              ⌖ {selectedProperty.location}
            </p>
          </div>

          <div className="property-modal-rating">
            <span>★</span>
            <strong>{selectedProperty.rating}</strong>
            <small>
              {selectedProperty.reviews} reviews
            </small>
          </div>
        </div>

        <div className="property-modal-info">
          <div>
            <span>Type</span>
            <strong>{selectedProperty.type}</strong>
          </div>

          <div>
            <span>Distance</span>
            <strong>
              {selectedProperty.distanceFromCollege} km
            </strong>
          </div>

          <div>
            <span>Availability</span>
            <strong>{selectedProperty.availability}</strong>
          </div>
        </div>

        <div className="property-modal-amenities">
  <div className="property-modal-section-heading">
    <span>AMENITIES</span>
    <small>Everything you need for a comfortable stay</small>
  </div>

  <div className="property-modal-amenity-grid">
    {selectedProperty.amenities?.map((amenity) => (
      <div
        className="property-modal-amenity"
        key={amenity}
      >
        <span className="property-modal-amenity-check">
          ✓
        </span>

        <span>{amenity}</span>
      </div>
    ))}
  </div>
</div>

<div className="property-modal-stay-info">
  <div className="property-modal-section-heading">
    <span>STAY INFORMATION</span>
    <small>Everything you should know before moving in</small>
  </div>

  <div className="property-modal-info-grid">
    <div className="property-modal-info-card">
      <span className="property-modal-info-icon">🍽️</span>
      <div>
        <span className="property-modal-info-label">Food & meals</span>
        <strong>
          {selectedProperty.details?.food || "Information unavailable"}
        </strong>
      </div>
    </div>

    <div className="property-modal-info-card">
      <span className="property-modal-info-icon">🛡️</span>
      <div>
        <span className="property-modal-info-label">Security</span>
        <strong>
          {selectedProperty.details?.security || "Information unavailable"}
        </strong>
      </div>
    </div>

    <div className="property-modal-info-card">
      <span className="property-modal-info-icon">💰</span>
      <div>
        <span className="property-modal-info-label">Security deposit</span>
        <strong>
          {selectedProperty.details?.deposit || "Information unavailable"}
        </strong>
      </div>
    </div>

    <div className="property-modal-info-card">
      <span className="property-modal-info-icon">📋</span>
      <div>
        <span className="property-modal-info-label">House rules</span>
        <strong>
          {selectedProperty.details?.rules || "Information unavailable"}
        </strong>
      </div>
    </div>
  </div>
</div>

<div className="property-modal-rooms">
  <div className="property-modal-section-heading">
    <span>ROOM OPTIONS</span>
    <small>Choose what works best for you</small>
  </div>

  <div className="property-modal-room-grid">
    {selectedProperty.rooms?.map((room) => (
      <div
        className="property-modal-room-card"
        key={room.id}
      >
        <div className="property-modal-room-top">
          <div>
            <span className="property-modal-room-label">
              ROOM TYPE
            </span>
            <strong>{room.type}</strong>
          </div>

          <span className="property-modal-room-chip">
            {room.shortLabel}
          </span>
        </div>

        <div className="property-modal-room-bottom">
          <div className="property-modal-room-price">
            <strong>
              ₹{room.price.toLocaleString("en-IN")}
            </strong>
            <span>/ month</span>
          </div>

          <span className="property-modal-room-availability">
            Available
          </span>
        </div>
      </div>
    ))}
  </div>
</div>

        <div className="property-modal-actions">
  <button
    type="button"
    className="property-modal-secondary"
    onClick={() => setShowPropertyDetails(false)}
  >
    Close
  </button>

  {!showOwnerContact && (
    <button
      type="button"
      className="property-modal-primary-button owner-contact-trigger"
     onClick={() => {
  if (!isLoggedIn) {
    handleLogin();
    return;
  }

  setShowOwnerContact(true);
}}
    >
      <span className="owner-contact-trigger-icon">☎</span>
      <span>Contact owner</span>
      <span className="owner-contact-trigger-arrow">→</span>
    </button>
  )}
</div>

{showOwnerContact && (
  <div className="owner-contact-card">
    <div className="owner-contact-header">
      <div>
        <span className="owner-contact-eyebrow">
          OWNER CONTACT
        </span>

        <h3>Talk to the property owner</h3>
      </div>

      <button
        type="button"
        className="owner-contact-close"
        onClick={() => setShowOwnerContact(false)}
        aria-label="Close owner contact"
      >
        ×
      </button>
    </div>

    <div className="owner-contact-person">
      <div className="owner-contact-avatar">
        👤
      </div>

      <div>
        <strong>Property Owner</strong>
        <span>{selectedProperty.name}</span>
      </div>
    </div>

    <div className="owner-contact-number">
      <span>Mobile number</span>
      <strong>
  {selectedProperty.contactNumber || "Contact number unavailable"}
</strong>
    </div>

    <a
  className="owner-call-button"
  href={`tel:${(selectedProperty.contactNumber || "").replace(/\s+/g, "")}`}
>
      <span>📞</span>
      Call owner
    </a>

    <button
      type="button"
      className="owner-contact-secondary"
      onClick={() => setShowOwnerContact(false)}
    >
      Back
    </button>
  </div>
)}
                </div>
      </div>
    </div>
  
)}
{showPropertyMap && selectedProperty && (
  <div
    className="property-map-overlay"
    onClick={() => setShowPropertyMap(false)}
  >
    <div
      className="property-map-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="property-map-header">
        <div>
          <span className="property-map-eyebrow">
            LOCATION
          </span>

          <h2>{selectedProperty.name}</h2>

          <p>
            {selectedProperty.location}
          </p>
        </div>

        <button
          type="button"
          className="property-map-close"
          onClick={() => setShowPropertyMap(false)}
          aria-label="Close map"
        >
          ×
        </button>
      </div>

      <div className="property-map-summary">
        <div className="property-map-summary-item">
          <span className="property-map-summary-icon">⌖</span>

          <div>
            <strong>
              {selectedProperty.distanceFromCollege} km
            </strong>

            <span>
              from {selectedProperty.college}
            </span>
          </div>
        </div>

        <div className="property-map-summary-item">
          <span className="property-map-summary-icon">★</span>

          <div>
            <strong>{selectedProperty.rating}</strong>

            <span>
              {selectedProperty.reviews} reviews
            </span>
          </div>
        </div>

        <div className="property-map-summary-item">
          <span className="property-map-summary-icon">₹</span>

          <div>
            <strong>
              ₹
              {Math.min(
                ...selectedProperty.rooms.map(
                  (room) => room.price
                )
              ).toLocaleString("en-IN")}
            </strong>

            <span>starting / month</span>
          </div>
        </div>
      </div>

      <div className="property-map-container">
        <MapContainer
          center={[
            selectedProperty.latitude,
            selectedProperty.longitude,
          ]}
          zoom={16}
          scrollWheelZoom={true}
          className="property-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker
            position={[
              selectedProperty.latitude,
              selectedProperty.longitude,
            ]}
          >
            <Popup>
              <strong>{selectedProperty.name}</strong>
              <br />
              {selectedProperty.location}
            </Popup>
          </Marker>
        </MapContainer>

        <div className="property-map-location-card">
          <span className="property-map-location-icon">
            ⌖
          </span>

          <div>
            <strong>{selectedProperty.name}</strong>
            <span>{selectedProperty.location}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

{/* FLOATING COMPARISON BAR */}
{compareProperties.length > 0 && (
  <div className="compare-floating-bar">
    <div className="compare-floating-content">
      <div className="compare-floating-info">
        <div>
          <strong>
            {compareProperties.length} {compareProperties.length === 1 ? "stay" : "stays"} selected
          </strong>

          <span>
            {compareProperties.map((property) => property.name).join(" • ")}
          </span>
        </div>
      </div>

      <div className="compare-floating-actions">
        <button
          type="button"
          className="compare-floating-clear"
          onClick={() => setCompareProperties([])}
        >
          Clear
        </button>

        <button
          type="button"
          className="compare-floating-button"
          onClick={() => setShowComparePanel(true)}
          disabled={compareProperties.length < 2}
        >
          Compare now
        </button>
      </div>
    </div>
  </div>
)}


{showComparePanel && (
  <div
    className="compare-modal-backdrop"
    onClick={() => setShowComparePanel(false)}
  >
    <div
      className="compare-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={(event) => event.stopPropagation()}
    >
      {/* HEADER */}
      <div className="compare-modal-header">
        <div>
          <span className="compare-modal-eyebrow">
            STAY COMPARISON
          </span>

          <h2 id="compare-modal-title">
            Compare your options
          </h2>

          <p>
            See the differences at a glance and choose the
            stay that fits you best.
          </p>
        </div>

        <button
          type="button"
          className="compare-modal-close"
          onClick={() => setShowComparePanel(false)}
          aria-label="Close comparison"
        >
          ×
        </button>
      </div>

      {/* COMPARISON */}
      <div className="compare-table-wrapper">
        <div className="compare-table">

          {/* PROPERTY */}
          <div className="compare-row compare-property-row">
            <div className="compare-label-cell">
              <span>Property</span>
            </div>

            {compareProperties.map((property) => {
              const rooms = Array.isArray(property.rooms)
                ? property.rooms
                : [];

              const prices = rooms
                .map((room) => room.price)
                .filter((price) => Number.isFinite(price));

              const minimumPrice =
                prices.length > 0
                  ? Math.min(...prices)
                  : null;

              return (
                <div
                  className="compare-property-cell"
                  key={property.id}
                >
                  <div
                    className="compare-property-image"
                    style={{
                      backgroundImage: `url(${property.image})`,
                    }}
                  />

                  <div className="compare-property-info">
                    <div className="compare-property-title-row">
                      <h3>{property.name}</h3>

                      <span>{property.type}</span>
                    </div>

                    <p>
                      <span>⌖</span>
                      {property.location}
                    </p>

                    {minimumPrice !== null && (
                      <strong>
                        ₹
                        {minimumPrice.toLocaleString("en-IN")}
                        <small>/month</small>
                      </strong>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RATING */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Rating</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell"
                key={property.id}
              >
                <span className="compare-rating">
                  ★ {property.rating}
                </span>

                <span className="compare-muted">
                  ({property.reviews} reviews)
                </span>
              </div>
            ))}
          </div>

          {/* DISTANCE */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Distance</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell"
                key={property.id}
              >
                <strong>
                  {property.distanceFromCollege} km
                </strong>

                <span className="compare-muted">
                  from {property.college}
                </span>
              </div>
            ))}
          </div>

          {/* AVAILABILITY */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Availability</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell"
                key={property.id}
              >
                <span className="compare-availability">
                  <span />
                  {property.availability}
                </span>
              </div>
            ))}
          </div>

          {/* ROOM OPTIONS */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Room options</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell compare-room-cell"
                key={property.id}
              >
                {Array.isArray(property.rooms) &&
                property.rooms.length > 0 ? (
                  property.rooms.map((room) => (
                    <span
                      className="compare-room-chip"
                      key={room.id}
                    >
                      {room.shortLabel}
                    </span>
                  ))
                ) : (
                  <span className="compare-muted">
                    Not available
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* AMENITIES */}
          {[
            "Wi-Fi",
            "AC",
            "Food",
            "Laundry",
            "Housekeeping",
            "Gym",
            "Parking",
            "Power backup",
            "CCTV",
          ].map((amenity) => (
            <div
              className="compare-row compare-amenity-row"
              key={amenity}
            >
              <div className="compare-label-cell">
                <span>{amenity}</span>
              </div>

              {compareProperties.map((property) => {
                const hasAmenity =
                  Array.isArray(property.amenities) &&
                  property.amenities.includes(amenity);

                return (
                  <div
                    className="compare-value-cell"
                    key={property.id}
                  >
                    <span
                      className={`compare-amenity-status ${
                        hasAmenity
                          ? "available"
                          : "unavailable"
                      }`}
                    >
                      {hasAmenity ? "✓" : "—"}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}

          {/* FOOD */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Food details</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell compare-text-cell"
                key={property.id}
              >
                {property.details?.food || "Not specified"}
              </div>
            ))}
          </div>

          {/* SECURITY */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Security</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell compare-text-cell"
                key={property.id}
              >
                {property.details?.security || "Not specified"}
              </div>
            ))}
          </div>

          {/* DEPOSIT */}
          <div className="compare-row">
            <div className="compare-label-cell">
              <span>Security deposit</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell compare-text-cell"
                key={property.id}
              >
                {property.details?.deposit || "Not specified"}
              </div>
            ))}
          </div>

          {/* RULES */}
          <div className="compare-row compare-last-row">
            <div className="compare-label-cell">
              <span>House rules</span>
            </div>

            {compareProperties.map((property) => (
              <div
                className="compare-value-cell compare-text-cell"
                key={property.id}
              >
                {property.details?.rules || "Not specified"}
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className="compare-modal-footer">
        <span>
          Comparing {compareProperties.length} stays
        </span>

        <div className="compare-footer-actions">
          <button
            type="button"
            className="compare-footer-clear"
            onClick={() => {
              setCompareProperties([]);
              setShowComparePanel(false);
            }}
          >
            Clear comparison
          </button>

          <button
            type="button"
            className="compare-footer-close"
            onClick={() => setShowComparePanel(false)}
          >
            Done
          </button>
        </div>
      </div>
    </div>
</div>
)}

{showAuthModal && (
  <div
    className="auth-modal-overlay"
    onClick={() => {
      if (!authLoading) {
        setShowAuthModal(false);
        setAuthError("");
        setAuthMessage("");
      }
    }}
  >
    <div
      className="auth-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="auth-modal-close"
        onClick={() => {
          if (!authLoading) {
            setShowAuthModal(false);
            setAuthError("");
            setAuthMessage("");
          }
        }}
        aria-label="Close authentication modal"
      >
        ×
      </button>

      <div className="auth-modal-header">
        <span className="auth-modal-eyebrow">
          THEBLUEKEY
        </span>

        <h2>
          {authMode === "login"
            ? "Welcome back"
            : "Create your account"}
        </h2>

        <p>
          {authMode === "login"
            ? "Log in to save stays, contact owners and manage your account."
            : "Create one account to save stays, contact owners and list your property."}
        </p>
      </div>

      <div className="auth-mode-switch">
        <button
          type="button"
          className={
            authMode === "login"
              ? "auth-mode-button active"
              : "auth-mode-button"
          }
          onClick={() => {
            setAuthMode("login");
            setAuthError("");
            setAuthMessage("");
          }}
          disabled={authLoading}
        >
          Log in
        </button>

        <button
          type="button"
          className={
            authMode === "signup"
              ? "auth-mode-button active"
              : "auth-mode-button"
          }
          onClick={() => {
            setAuthMode("signup");
            setAuthError("");
            setAuthMessage("");
          }}
          disabled={authLoading}
        >
          Sign up
        </button>
      </div>

      <form
        className="auth-form"
        onSubmit={handleAuthSubmit}
      >
        {authMode === "signup" && (
          <div className="auth-form-field">
            <label htmlFor="auth-name">
              Full name
            </label>

            <input
              id="auth-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              disabled={authLoading}
            />
          </div>
        )}

        <div className="auth-form-field">
          <label htmlFor="auth-email">
            Email address
          </label>

          <input
            id="auth-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            disabled={authLoading}
          />
        </div>

        {authMode === "signup" && (
          <div className="auth-form-field">
            <label htmlFor="auth-phone">
              Phone number
            </label>

            <input
              id="auth-phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              autoComplete="tel"
              maxLength="15"
              disabled={authLoading}
            />
          </div>
        )}

        <div className="auth-form-field">
          <label htmlFor="auth-password">
            Password
          </label>

          <input
            id="auth-password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete={
              authMode === "login"
                ? "current-password"
                : "new-password"
            }
            minLength="6"
            required
            disabled={authLoading}
          />
        </div>

        {authError && (
          <div className="auth-form-message error">
            {authError}
          </div>
        )}

        {authMessage && (
          <div className="auth-form-message success">
            {authMessage}
          </div>
        )}

        <button
          type="submit"
          className="auth-submit-button"
          disabled={authLoading}
        >
          {authLoading ? (
            <span className="auth-submit-loading">
              <span className="auth-spinner" />
              {authMode === "login"
                ? "Logging in..."
                : "Creating account..."}
            </span>
          ) : (
            authMode === "login"
              ? "Log in"
              : "Create account"
          )}
        </button>
      </form>

      <div className="auth-modal-footer">
        <span>
          {authMode === "login"
            ? "New to TheBlueKey?"
            : "Already have an account?"}
        </span>

        <button
          type="button"
          onClick={() => {
            setAuthMode(
              authMode === "login"
                ? "signup"
                : "login"
            );
            setAuthError("");
            setAuthMessage("");
          }}
          disabled={authLoading}
        >
          {authMode === "login"
            ? "Create an account"
            : "Log in instead"}
        </button>
      </div>
    </div>
  </div>
)}

</main>
  );
}

export default App;