export const projectsData = [

  {
    id: "bookloop",
    caseStudyUrl: "/case-studies/bookloop/",
    number: "01",
    badge: "Featured Project",
    category: "Node.js Full-Stack / MVC",
    subtitle: "Student Textbook Exchange Platform",
    title: "BookLoop",
    shortDescription: "A student-focused textbook marketplace for buying, selling, exchanging, and donating academic books.",
    fullDescription: "Developed a full-stack textbook exchange platform that allows students to create and manage book listings, search and filter academic books, and sell, donate, or exchange them. Implemented secure authentication and authorization, book ownership controls, request-based workflows, request notifications, image uploads with Cloudinary, and MongoDB-based data management. Built the application using an MVC architecture with a responsive EJS and Bootstrap interface.",
    languages: ["JavaScript", "HTML", "CSS"],
    implementationDetails: [
      "Browser views use EJS-generated HTML, Bootstrap, custom CSS and JavaScript; Express routes and controllers organize the backend.",
      "Mongoose models represent users, books, and requests. Requests can be pending, accepted, or rejected by the book owner.",
      "Passport-based sessions and route permissions protect listings and request actions, with Joi and Mongoose validation.",
      "The app is hosted on Render, with MongoDB Atlas for application records and Cloudinary for book images."
    ],
    plannedFeature: "In-app real-time chat planned to replace external messaging after request acceptance.",
    keyCapabilities: [
      "Student-focused academic textbook marketplace",
      "Buy, sell, exchange, and donate workflows",
      "Book listing management with search & filtering",
      "Secure authentication & authorization with Passport.js",
      "Ownership-based access control and request notifications",
      "Cloudinary image uploads & MongoDB Atlas persistence"
    ],
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Bootstrap 5",
      "JavaScript",
      "Passport.js",
      "Joi",
      "Cloudinary",
      "Multer",
      "Express Session",
      "Connect-Mongo"
    ],
    githubUrl: "https://github.com/saadshaikh12312/BookLoop",
    liveDemoUrl: "https://bookloop-8vh5.onrender.com/",
    images: [
      {
        url: "/images/bookloop/01-browse-books.webp",
        previewUrl: "/images/bookloop/01-browse-books-preview.webp",
        thumbnailUrl: "/images/bookloop/01-browse-books-thumb.webp",
        caption: "Available Books Catalog"
      },
      {
        url: "/images/bookloop/02-filter-books.webp",
        previewUrl: "/images/bookloop/02-filter-books-preview.webp",
        thumbnailUrl: "/images/bookloop/02-filter-books-thumb.webp",
        caption: "Filter by Course, Condition & Exchange Type"
      },
      {
        url: "/images/bookloop/03-search-results.webp",
        previewUrl: "/images/bookloop/03-search-results-preview.webp",
        thumbnailUrl: "/images/bookloop/03-search-results-thumb.webp",
        caption: "Subject Search & Matching Books"
      },
      {
        url: "/images/bookloop/04-book-details.webp",
        previewUrl: "/images/bookloop/04-book-details-preview.webp",
        thumbnailUrl: "/images/bookloop/04-book-details-thumb.webp",
        caption: "Book Details & Request Action"
      },
      {
        url: "/images/bookloop/05-donation-listing.webp",
        previewUrl: "/images/bookloop/05-donation-listing-preview.webp",
        thumbnailUrl: "/images/bookloop/05-donation-listing-thumb.webp",
        caption: "Textbook Donation Listing"
      },
      {
        url: "/images/bookloop/06-signup.webp",
        previewUrl: "/images/bookloop/06-signup-preview.webp",
        thumbnailUrl: "/images/bookloop/06-signup-thumb.webp",
        caption: "Student Account Registration"
      },
      {
        url: "/images/bookloop/07-login.webp",
        previewUrl: "/images/bookloop/07-login-preview.webp",
        thumbnailUrl: "/images/bookloop/07-login-thumb.webp",
        caption: "User Login"
      },
      {
        url: "/images/bookloop/08-add-book.webp",
        previewUrl: "/images/bookloop/08-add-book-preview.webp",
        thumbnailUrl: "/images/bookloop/08-add-book-thumb.webp",
        caption: "Host a Book — Listing Details"
      },
      {
        url: "/images/bookloop/09-exchange-upload.webp",
        previewUrl: "/images/bookloop/09-exchange-upload-preview.webp",
        thumbnailUrl: "/images/bookloop/09-exchange-upload-thumb.webp",
        caption: "Pricing, Exchange Options & Image Upload"
      },
      {
        url: "/images/bookloop/10-my-books.webp",
        previewUrl: "/images/bookloop/10-my-books-preview.webp",
        thumbnailUrl: "/images/bookloop/10-my-books-thumb.webp",
        caption: "My Books — Personal Listings"
      },
      {
        url: "/images/bookloop/11-owner-controls.webp",
        previewUrl: "/images/bookloop/11-owner-controls-preview.webp",
        thumbnailUrl: "/images/bookloop/11-owner-controls-thumb.webp",
        caption: "Owned Listing — Edit & Mark as Sold"
      },
      {
        url: "/images/bookloop/12-edit-book.webp",
        previewUrl: "/images/bookloop/12-edit-book-preview.webp",
        thumbnailUrl: "/images/bookloop/12-edit-book-thumb.webp",
        caption: "Edit Existing Book Details"
      }
    ]
  },
  {
    id: "wonderlust",
    caseStudyUrl: "/case-studies/wonderlust/",
    number: "02",
    badge: "Featured Project",
    category: "Node.js Full-Stack / MVC",
    subtitle: "Travel & Accommodation Listing Platform",
    title: "Wonderlust",
    shortDescription: "A full-stack travel listing platform inspired by Airbnb for discovering, creating, reviewing, and managing accommodation listings.",
    fullDescription: "Developed a full-stack travel listing platform inspired by Airbnb that allows users to explore, create, update, and manage accommodation listings. Implemented secure authentication and authorization with Passport.js, ownership-based access control, listing and review management, search functionality, location autocomplete, and interactive maps using Mapbox. Integrated Cloudinary for image upload and management, MongoDB and Mongoose for data storage and schema design, and Joi for server-side validation. Built using an MVC architecture with a responsive EJS and Bootstrap interface.",
    languages: ["JavaScript", "HTML", "CSS"],
    implementationDetails: [
      "Express routes, controllers, Mongoose models and EJS views form the MVC application; vanilla JavaScript and CSS support the browser interface.",
      "Mapbox autocomplete and geocoding produce GeoJSON coordinates for listing maps with markers.",
      "Passport handles user authentication with MongoDB-backed sessions. Listing owners and review authors have separate authorization checks.",
      "Listing image files are stored in Cloudinary and their metadata is stored in MongoDB. Joi and centralized error handling validate incoming data."
    ],
    keyCapabilities: [
      "Accommodation listing discovery & category filtering",
      "Listing creation, editing, and deletion with ownership control",
      "Authentication and authorization with Passport.js",
      "Interactive Mapbox geolocation & location autocomplete",
      "Review and 5-star rating system with Cloudinary image management",
      "MongoDB persistence with Joi server-side validation"
    ],
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Bootstrap 5",
      "JavaScript",
      "Passport.js",
      "Joi",
      "Cloudinary",
      "Multer",
      "Mapbox",
      "Express Session",
      "Connect-Mongo"
    ],
    githubUrl: "https://github.com/saadshaikh12312/Wonderlust",
    liveDemoUrl: "https://wonderlust-rqhl.onrender.com/listings",
    images: [
      {
        url: "/images/wonderlust/01-home-explore.webp",
        previewUrl: "/images/wonderlust/01-home-explore-preview.webp",
        thumbnailUrl: "/images/wonderlust/01-home-explore-thumb.webp",
        caption: "Explore Listings & Category Filter Bar"
      },
      {
        url: "/images/wonderlust/02-listing-details.webp",
        previewUrl: "/images/wonderlust/02-listing-details-preview.webp",
        thumbnailUrl: "/images/wonderlust/02-listing-details-thumb.webp",
        caption: "Accommodation Details & Pricing View"
      },
      {
        url: "/images/wonderlust/03-mapbox.webp",
        previewUrl: "/images/wonderlust/03-mapbox-preview.webp",
        thumbnailUrl: "/images/wonderlust/03-mapbox-thumb.webp",
        caption: "Interactive Mapbox Geolocation"
      },
      {
        url: "/images/wonderlust/04-add-listing.webp",
        previewUrl: "/images/wonderlust/04-add-listing-preview.webp",
        thumbnailUrl: "/images/wonderlust/04-add-listing-thumb.webp",
        caption: "Add New Listing Creation Form"
      },
      {
        url: "/images/wonderlust/05-update-listing.webp",
        previewUrl: "/images/wonderlust/05-update-listing-preview.webp",
        thumbnailUrl: "/images/wonderlust/05-update-listing-thumb.webp",
        caption: "Update / Edit Existing Listing"
      },
      {
        url: "/images/wonderlust/06-signup.webp",
        previewUrl: "/images/wonderlust/06-signup-preview.webp",
        thumbnailUrl: "/images/wonderlust/06-signup-thumb.webp",
        caption: "User Account Registration"
      },
      {
        url: "/images/wonderlust/07-login.webp",
        previewUrl: "/images/wonderlust/07-login-preview.webp",
        thumbnailUrl: "/images/wonderlust/07-login-thumb.webp",
        caption: "User Authentication Login"
      },
      {
        url: "/images/wonderlust/08-reviews.webp",
        previewUrl: "/images/wonderlust/08-reviews-preview.webp",
        thumbnailUrl: "/images/wonderlust/08-reviews-thumb.webp",
        caption: "Review & 5-Star Rating Subsystem"
      }
    ]
  },
];

export const portfolioSiteData = {
  title: "Saad Shaikh Portfolio",
  languages: ["JavaScript", "HTML", "CSS"],
  techStack: ["React", "Vite", "Tailwind CSS", "EmailJS", "Netlify"],
  features: [
    "Responsive portfolio sections, project screenshot galleries, resume and contact links.",
    "Validated contact form powered by EmailJS.",
    "AI portfolio assistant powered by Gemini through a server-side Netlify Function."
  ],
  githubUrl: "https://github.com/saadshaikh12312/saad-shaikh-portfolio"
};
