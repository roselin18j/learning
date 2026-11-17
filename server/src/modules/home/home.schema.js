import mongoose from "mongoose";

const { Schema } = mongoose;


const heroSlideSchema = new Schema(
  {
    badge: {
      type: String,
      default: "",
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    primaryButton: {
      text: {
        type: String,
        default: "",
      },
      link: {
        type: String,
        default: "",
      },
    },

    secondaryButton: {
      text: {
        type: String,
        default: "",
      },
      link: {
        type: String,
        default: "",
      },
    },

    image: {
      url: {
        type: String,
        default: "",
      },

      publicId: {
        type: String,
        default: "",
      }
    },

    imageAlt: {
      type: String,
      default: "",
      trim: true,
    },

    overlayOpacity: {
      type: Number,
      default: 0.5,
      min: 0,
      max: 1,
    },

    order: {
      type: Number,
      default: 1,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const heroSchema = new Schema(
  {
    autoPlay: {
      type: Boolean,
      default: true,
    },

    autoPlaySpeed: {
      type: Number,
      default: 5000,
      min: 1000,
    },

    showNavigation: {
      type: Boolean,
      default: true,
    },

    showPagination: {
      type: Boolean,
      default: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    slides: {
      type: [heroSlideSchema],
      default: [],
    },
  },
  {
    _id: false,
  }
);

/* ---------------- About Preview ---------------- */

const featureSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const aboutSchema = new Schema(
  {
    badge: {
      type: String,
      default: "WHO WE ARE",
      trim: true,
    },

    title: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    features: {
      type: [featureSchema],
      default: [],
      validate: {
        validator: (v) => v.length <= 4,
        message: "Maximum 4 features are allowed.",
      },
    },

    image: {
      url: {
        type: String,
        default: "",
      },

      publicId: {
        type: String,
        default: "",
      },

      alt: {
        type: String,
        default: "About Us",
        trim: true,
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);


/* ---------------- Services ---------------- */

const serviceSchema = new Schema(
  {
    badge: {
      type: String,
      default: "Our Service",
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);


// Events heading

const eventsSectionSchema = new Schema(
  {
    badge: {
      type: String,
      default: "Our Events",
      trim: true,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);


const whyChooseSchema = new Schema(
    {
        badge: {
            type: String,
            default: "Why families trust us",
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            default: "",
            trim: true,
        },

        image: {
            url: {
                type: String,
                required: true,
            },

            publicId: {
                type: String,
                required: true,
            },

            alt: {
                type: String,
                default: "",
            },
        },

        stats: {
            number: {
                type: String,
                default: "18K+",
            },

            title: {
                type: String,
                default: "Lives Positively Impacted",
            },
        },

        features: [
            {
                title: {
                    type: String,
                    required: true,
                    trim: true,
                },
            },
        ],

        button: {
            text: {
                type: String,
                default: "Learn More",
            },

            link: {
                type: String,
                default: "/about",
            },
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        _id: false,
    }
);

/* ---------------- Impact Counter ---------------- */

const counterSchema = new Schema(
  {
    title: String,

    value: Number,

    suffix: String,

    icon: String,
  },
  { _id: false }
);

const impactSchema = new Schema(
  {
    title: String,

    counters: [counterSchema],

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ---------------- Events ---------------- */

const eventsSchema = new Schema(
  {
    title: String,

    subtitle: String,

    totalShow: {
      type: Number,
      default: 3,
    },

    buttonText: String,

    buttonLink: String,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ---------------- Gallery ---------------- */

const gallerySchema = new Schema(
  {
    title: String,

    subtitle: String,

    totalShow: {
      type: Number,
      default: 8,
    },

    buttonText: String,

    buttonLink: String,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ---------------- Transparency ---------------- */

const transparencySchema = new Schema(
  {
    title: String,

    subtitle: String,

    description: String,

    buttonText: String,

    buttonLink: String,

    image: String,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ---------------- Donation CTA ---------------- */

const donationSchema = new Schema(
  {
    title: String,

    subtitle: String,

    description: String,

    buttonText: String,

    buttonLink: String,

    backgroundImage: String,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ---------------- SEO ---------------- */

const seoSchema = new Schema(
  {
    metaTitle: String,

    metaDescription: String,

    keywords: [String],

    ogImage: String,
  },
  { _id: false }
);

/* ---------------- Home ---------------- */

const homeSchema = new Schema(
  {
    hero: heroSchema,

    about: aboutSchema,

    services: serviceSchema,

    whyChoose: whyChooseSchema,

    impact: impactSchema,

    events: eventsSchema,

    gallery: gallerySchema,

    transparency: transparencySchema,

    donation: donationSchema,

    seo: seoSchema,
  },
  {
    timestamps: true,
  }
);


export {
  heroSlideSchema,
  heroSchema,
  aboutSchema,
  serviceSchema,
  whyChooseSchema,
  eventsSectionSchema,
};