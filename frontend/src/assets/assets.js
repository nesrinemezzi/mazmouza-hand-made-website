import logo from "./logo.png";
import cart from "./shopping-cart.png";
import user from "./user.png";
import header from "./header-background.png";
import logo_header from "./logo-header.png";
import instagram from "./instagram.png";
import tiktok from "./tik-tok.png";
import footer_logo from "./footer-logo.png";
import back from "./back.png";
import close from "./close.png";
import trash from "./trash.png";

import item1 from "./item_1.png";
import item2 from "./item_2.png";
import item3 from "./item_3.png";
import item4 from "./item_4.png";
import item5 from "./item_5.png";
import item6 from "./item_6.png";
import item7 from "./item_7.png";
import item8 from "./item_8.png";
import item9 from "./item_9.png";
import item10 from "./item_10.png";
import item11 from "./item_11.png";
import item12 from "./item_12.png";

import item_1 from "./item1.png";
import item_2 from "./item2.png";
import item_3 from "./item3.png";
import item_4 from "./item4.png";

import category_1 from "./category1.png";
import category_2 from "./category2.png";
import category_3 from "./category3.png";

export const discount_code = "MAZMOUZA20";
export const discount_percent = "20";
export const shipping_fees = 8;

export const assets = {
  logo,
  cart,
  user,
  header,
  logo_header,
  instagram,
  tiktok,
  footer_logo,
  back,
  close,
  trash,
};

export const product_list = [
  {
    _id: 1,
    name: "Sun-Kissed makeup bag",
    image: item1,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: false,
  },
  {
    _id: 2,
    name: "Pink polka dots makeup bag",
    image: item2,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: false,
  },
  {
    _id: 3,
    name: "Blue polka dots makeup bag",
    image: item3,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 4,
    name: "Pink ocean makeup bag",
    image: item4,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 5,
    name: "Lavander garden makeup bag",
    image: item5,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 6,
    name: "Red hearts laptop case",
    image: item_3,
    category: "laptop_case",
    type: "custom_size",

    price: 25,

    available: false,
  },
  {
    _id: 7,
    name: "Polka dots set",
    image: item_2,
    category: "set",
    type: "simple",

    price: 45,
    description: "Includes makeup bag + pouch",

    available: true,
  },
  {
    _id: 8,
    name: "Spring green makeup bag",
    image: item6,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 9,
    name: "Blush charm makeup bag",
    image: item7,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 10,
    name: "Red hearts makeup bag",
    image: item8,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 11,
    name: "Blush charm laptop case",
    image: item11,
    category: "laptop_case",
    type: "custom_size",

    price: 25,

    available: true,
  },
  {
    _id: 12,
    name: "Just a girl set",
    image: item12,
    category: "set",
    type: "simple",

    price: 45,
    description: "Includes makeup bag + pouch",

    available: true,
  },
];

export const categoty_list = [
  {
    _id: "1",
    name: "Makeup bags",
    image: category_1,
  },
  {
    _id: "2",
    name: "Laptop cases",
    image: category_2,
  },
  {
    _id: "3",
    name: "Sets",
    image: category_3,
  },
];

export const BestSeller_list = [
  {
    _id: 1,
    name: "Sun-Kissed makeup bag",
    image: item1,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
  {
    _id: 7,
    name: "Polka dots set",
    image: item_2,
    category: "set",
    type: "simple",

    price: 45,
    description: "Includes makeup bag + pouch",

    available: true,
  },
  {
    _id: 6,
    name: "Red hearts laptop case",
    image: item_3,
    category: "laptop_case",
    type: "custom_size",

    price: 25,

    available: true,
  },
  {
    _id: 4,
    name: "Pink ocean makeup bag",
    image: item4,
    category: "makeup_bag",
    type: "multi_size",

    sizes: [
      { label: "S", price: 10 },
      { label: "M", price: 17 },
      { label: "L", price: 20 },
    ],

    available: true,
  },
];
