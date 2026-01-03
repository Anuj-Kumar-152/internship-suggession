

export const products = [
  
  {
    id: "p3",
    name: "Sony WH-1000XM5 Headphones",
    slug: "sony-wh-1000xm5",
    price: 34999,
    discountPrice: 29999,
    currency: "INR",
    rating: 4.8,
    totalReviews: 2100,
    inStock: true,
    category: "Headphones",
    brand: "Sony",
    thumbnail: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb",
    images: [
      {
        id: "img3",
        url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb",
        alt: "Sony noise cancelling headphones"
      }
    ],
    createdAt: new Date()
  },

  {
    id: "p4",
    name: "MacBook Air M2",
    slug: "macbook-air-m2",
    price: 114999,
    discountPrice: 109999,
    currency: "INR",
    rating: 4.7,
    totalReviews: 870,
    inStock: true,
    category: "Laptops",
    brand: "Apple",
    thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    images: [
      {
        id: "img4",
        url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
        alt: "MacBook Air M2"
      }
    ],
    createdAt: new Date()
  },

  {
    id: "p5",
    name: "Dell XPS 13",
    slug: "dell-xps-13",
    price: 99999,
    discountPrice: 94999,
    currency: "INR",
    rating: 4.4,
    totalReviews: 640,
    inStock: true,
    category: "Laptops",
    brand: "Dell",
    thumbnail: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed",
    images: [
      {
        id: "img5",
        url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed",
        alt: "Dell XPS laptop"
      }
    ],
    createdAt: new Date()
  },

  
  {
    id: "p7",
    name: "Apple Watch Series 9",
    slug: "apple-watch-series-9",
    price: 45999,
    discountPrice: 42999,
    currency: "INR",
    rating: 4.6,
    totalReviews: 780,
    inStock: true,
    category: "Smart Watch",
    brand: "Apple",
    thumbnail: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d",
    images: [
      {
        id: "img7",
        url: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d",
        alt: "Apple Watch"
      }
    ],
    createdAt: new Date()
  },

  {
    id: "p9",
    name: "Logitech MX Master 3S",
    slug: "logitech-mx-master-3s",
    price: 9999,
    discountPrice: 8999,
    currency: "INR",
    rating: 4.8,
    totalReviews: 1200,
    inStock: true,
    category: "Accessories",
    brand: "Logitech",
    thumbnail: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
    images: [
      {
        id: "img9",
        url: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
        alt: "Wireless mouse"
      }
    ],
    createdAt: new Date()
  },

  {
    id: "p10",
    name: "HP Mechanical Keyboard",
    slug: "hp-mechanical-keyboard",
    price: 4999,
    discountPrice: 3999,
    currency: "INR",
    rating: 4.1,
    totalReviews: 320,
    inStock: true,
    category: "Accessories",
    brand: "HP",
    thumbnail: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    images: [
      {
        id: "img10",
        url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
        alt: "Mechanical keyboard"
      }
    ],
    createdAt: new Date()
  }
];


export const dummyPosts = [
  {
    id: "post1",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    title: "Building a Modern React UI",
    description:
      "Learn how to build clean, reusable, and scalable UI components using React and Tailwind CSS.",
    tags: ["react", "tailwind", "frontend"],
    author: {
      id: "u1",
      name: "Jay Kumar",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    },
    likes: 120,
    commentsCount: 18,
    createdAt: "2025-01-01T10:30:00Z",
  },

  {
    id: "post2",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    title: "Spring Boot Authentication with JWT",
    description:
      "A complete guide to implementing secure authentication using JWT in Spring Boot applications.",
    tags: ["springboot", "jwt", "backend"],
    author: {
      id: "u1",
      name: "Jay Kumar",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    },
    likes: 240,
    commentsCount: 42,
    createdAt: "2025-01-03T14:15:00Z",
  },

  {
    id: "post3",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    title: "Node.js REST API Best Practices",
    description:
      "Understand folder structure, error handling, validation, and performance tips for Node.js APIs.",
    tags: ["nodejs", "express", "api"],
    author: {
      id: "u1",
      name: "Jay Kumar",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    },
    likes: 310,
    commentsCount: 55,
    createdAt: "2025-01-05T09:00:00Z",
  },

  {
    id: "post4",
    image: "https://images.unsplash.com/photo-1508780709619-79562169bc64",
    title: "Cracking DSA Interviews Efficiently",
    description:
      "How to plan DSA preparation smartly using LeetCode, GFG, and real interview patterns.",
    tags: ["dsa", "interview", "leetcode"],
    author: {
      id: "u1",
      name: "Jay Kumar",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    },
    likes: 410,
    commentsCount: 73,
    createdAt: "2025-01-07T18:45:00Z",
  },

  {
    id: "post5",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "Full Stack Developer Roadmap 2025",
    description:
      "A practical roadmap covering frontend, backend, system design, and deployment for full stack devs.",
    tags: ["fullstack", "career", "roadmap"],
    author: {
      id: "u1",
      name: "Jay Kumar",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    },
    likes: 560,
    commentsCount: 96,
    createdAt: "2025-01-10T11:20:00Z",
  },
];
