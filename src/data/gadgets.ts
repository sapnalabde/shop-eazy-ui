export interface Gadget {
  id: string;
  name: string;
  brand: string;
  category:
    | "Smart Home"
    | "Mobile Accessories"
    | "Desk Setup Gadgets"
    | "Kitchen Utility"
    | "Travel Accessories"
    | "Home Organization"
    | "Measuring Tools";
  price: number | any;
  originalPrice?: number;
  rating: any;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  description: string;
  specs: Record<string, string>;
  buyUrl: string;
  imageColor: string;
  imageUrl?: string;
  imageUrls?: string[];
}
import sh_1 from "../assets/sh-1/image.png";
import mt_1 from "../assets/mt-1/image.webp";
import mt_12 from "../assets/mt-1/image.png";
import sh_2 from "../assets/sh-2/image.png";
import sh_21 from "../assets/sh-2/61PMKrzP-1L._SL1500_.jpg";

// const generateBuyUrl = (name: string) =>
//   `https://www.amazon.com/s?k=${encodeURIComponent(name)}`;

export const GADGETS: Gadget[] = [
  //Smart Home
  {
    id: "sh_1",
    name: "Wall-Mounted Motion Sensor Light",
    brand: "Dwiti Enterprise",
    category: "Smart Home",
    price: 333,
    rating: 4.6,
    reviewCount: 8,
    inStock: true,
    isNew: false,
    description:
      "Illuminate your home effortlessly with this Motion Sensor Light Indoor featuring a convenient Wireless Stick on design this Hallway Lamp easily adheres to any without the need for tools or wiring simply peel and stick it to provide Portable Bright Wireless Lighting in dark areas like Room Bedrooms Kitchens and Hallways it automatically turns on when motion is detected ensuring safety and convenience throughout your Home Wall Indoor spaces.",
    specs: {
      Patterns: "Dual Beam Projection",
      Wattage: "3 W",
      "Power Requirement": "3.7",
      "Power Source": "Battery Powered, USB",
    },
    buyUrl:
      "https://dl.flipkart.com/dl/dwiti-enterprise-wall-mounted-motion-sensor-light-multi-color-ambient-lighting-staircase-light/p/itm20c49690bb3aa?pid=LLSHGCUACQMGTAHT&lid=LSTLLSHGCUACQMGTAHTRMGPXU&marketplace=FLIPKART&q=Motion+sensor+lights&store=igc/b4q&srno=s_1_15&otracker=search&otracker1=search&fm=Search&iid=a363a879-13b3-4772-aaa3-ef1c38bbc94d.LLSHGCUACQMGTAHT.SEARCH&ppt=sp&ppn=sp&ssid=arfl2i4xn40000001781095273046&qH=14b4346069bfa938&ov_redirect=true&ov_redirect=true&_refId=&_appId=CL",
    imageColor: "#000",
    imageUrl: sh_1,
    imageUrls: [sh_1, mt_1]
  },
  {
    id: "sh_2",
    name: "Motion Sensor LED Light Sensor Light",
    brand: "DORESshop",
    category: "Smart Home",
    price: 265,
    rating: 4.3,
    reviewCount: 7385,
    inStock: true,
    isNew: false,
    description:
      "This rechargeable motion sensor LED light provides hands-free illumination with instant motion detection and automatic ON/OFF functionality for added convenience. Its wireless magnetic design with adhesive backing allows quick installation without drilling or wiring. Ideal for wardrobes, cabinets, shelves, kitchens, hallways, stairs, bathrooms, and other indoor spaces, it delivers reliable lighting wherever needed. The compact, cordless design helps improve nighttime visibility while keeping spaces organized and clutter-free.",
    specs: {
      "Finish Type": "Polished",
      "Product Dimensions": "10D x 8W x 8H Centimeters",
      "Item Weight": "285 g",
      "Lamp Type": "Night Light",
      "Style": "Modern",
      "Brand": "DORESshop",
      "Colour": "White",
      "Special Feature":
        "Automatic On Off Sensor, Magnetic Mounting System, Motion Detection Technology, Rechargeable Battery Operated, Wireless Installation Design",
      "Material": "Plastic",
      "Room Type": "Bedroom, Kitchen, Patio, Study Room",
    },
    buyUrl: "https://amzn.in/d/00JX5Owk",
    imageColor: "#000",
    imageUrl: sh_2,
    imageUrls: [sh_2, sh_21],
  },

  //Tools
  {
    id: "mt_1",
    name: "Digital Voltage Tester",
    brand: "Gadget Hero's",
    category: "Measuring Tools",
    price: 528.0,
    rating: 4.9,
    reviewCount: 8,
    inStock: true,
    isNew: true,
    description:
      "The ultimate iPhone featuring a titanium design, super retina XDR display, and A18 Pro chip.",
    specs: {
      "Measurement Range ": "3-7v",
      Color: "Black",
      "Body Material": "ABS",
    },
    buyUrl:
      "https://dl.flipkart.com/dl/gadget-hero-s-digital-voltage-tester/p/itmec4b86683351c?pid=VLTG27SWFGEFHJCW&lid=LSTVLTG27SWFGEFHJCWVQHPF9&marketplace=FLIPKART&store=search.flipkart.com&srno=b_1_7&otracker=browse&fm=organic&iid=80e543f5-12dc-4e1d-a21f-97d8b38ed6f3.VLTG27SWFGEFHJCW.SEARCH&ppt=sp&ppn=productListView&ssid=xpkskb9wls0000001781092253342&ov_redirect=true&ov_redirect=true&_refId=&_appId=CL",
    imageColor: "#1A1A1A",
    imageUrl: mt_1,
    imageUrls: [mt_1, mt_12],
  },
];

export const CATEGORIES = [
  "All",
  "Smart Home",
  "Mobile Accessories",
  "Desk Setup Gadgets",
  "Kitchen Utility",
  "Travel Accessories",
  "Home Organization",
  "Measuring Tools",
] as const;

export const BRANDS = Array.from(new Set(GADGETS.map((g) => g.brand))).sort();
