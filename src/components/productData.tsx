export interface Product {
  name?: string;
  image?: string;
  _id: number;
  isFavorited?: boolean;
  sourceImage: string;
  productName: string;
  brand?: string;
  price: number;
  description?: string;
  stock?: number;
  quantity?: number;
  rating?: number;
  commentsCount?: number;
  updatedAt: string;
  tag: string;
}

export const productData: Product[] = [
  // Product 1
  {
    id: 1,
    isFavorited: false,
    sourceImage: `/productsHome${1}.jpeg`,
    productName: 'Apple iPhone 14 Pro',
    brand: 'اپل',
    price: 10000,
    description: 'مدل پرو پرچمدار اپل با تراشه A16.',
    stock: 10,
    quantity: 52,
    rating: 5,
    commentsCount: 4202,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 2
  {
    id: 2,
    isFavorited: true,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${2}.jpeg`,
    productName: 'Samsung Galaxy S23 U',
    brand: 'سامسونگ',
    price: 9000,
    description: 'پرچمدار سامسونگ با قلم S Pen و دوربین ۲۰۰ مگاپیکسلی.',
    stock: 5,
    quantity: 120,
    rating: 4.5,
    commentsCount: 3100,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 3
  {
    id: 3,
    isFavorited: false,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${3}.jpeg`,
    productName: 'HP Spectre x360',
    brand: 'اچ پی',
    price: 15000,
    description: 'لپ‌تاپ دو در یک لمسی با طراحی لوکس.',
    stock: 25,
    quantity: 45,
    rating: 4.2,
    commentsCount: 150,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 4
  {
    id: 4,
    isFavorited: true,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${4}.jpeg`,
    productName: 'Dell 27-inch 4K Monitor',
    brand: 'دل',
    price: 5000,
    description: 'مانیتور با رزولوشن 4K و قابلیت HDR.',
    stock: 8,
    quantity: 200,
    rating: 4.8,
    commentsCount: 890,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 5
  {
    id: 5,
    isFavorited: false,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${5}.jpeg`,
    productName: 'Sony WH-1000XM5',
    brand: 'سونی',
    price: 8000,
    description: 'هدفون حذف نویز پیشرو در صنعت.',
    stock: 40,
    quantity: 500,
    rating: 5,
    commentsCount: 6500,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 6
  {
    id: 6,
    isFavorited: false,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${6}.jpeg`,
    productName: 'Logitech MX Master 3S',
    brand: 'لاجیتک',
    price: 1500,
    description: 'ماوس ارگونومیک با اسکرول الکترومغناطیسی.',
    stock: 60,
    quantity: 800,
    rating: 4.6,
    commentsCount: 2200,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 7
  {
    id: 7,
    isFavorited: true,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${7}.jpeg`,
    productName: 'Xiaomi Smart Watch S1',
    brand: 'شیائومی',
    price: 3000,
    description: 'ساعت هوشمند با GPS و باتری قوی.',
    stock: 30,
    quantity: 350,
    rating: 4.1,
    commentsCount: 750,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 8
  {
    id: 8,
    isFavorited: false,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${8}.jpeg`,
    productName: 'Nintendo Switch OLED',
    brand: 'نینتندو',
    price: 7000,
    description: 'کنسول بازی هیبریدی با صفحه OLED.',
    stock: 12,
    quantity: 90,
    rating: 4.9,
    commentsCount: 1200,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 9
  {
    id: 9,
    isFavorited: false,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${9}.jpeg`,
    productName: 'Amazon Kindle Paperwhite',
    brand: 'آمازون',
    price: 2500,
    description: 'کتابخوان الکترونیکی ضدآب با نور قابل تنظیم.',
    stock: 55,
    quantity: 400,
    rating: 4.7,
    commentsCount: 1800,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
  // Product 10
  {
    id: 10,
    isFavorited: true,
    // آدرس صحیح وب: مستقیم در پوشه Public/
    sourceImage: `/productsHome${10}.jpeg`,
    productName: 'GoPro HERO 12',
    brand: 'گوپرو',
    price: 4500,
    description: 'دوربین اکشن با کیفیت فیلمبرداری 5K.',
    stock: 7,
    quantity: 60,
    rating: 4.4,
    commentsCount: 950,
    updatedAt: `2024-06-01T12:00:00Z`,
    tag: 'mobile',
  },
];
