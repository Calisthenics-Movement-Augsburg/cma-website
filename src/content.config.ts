import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const downloads = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/downloads',
	}),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		format: z.string().default('PDF'),
		file: z.string(),
		order: z.number(),
	}),
});

const faq = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/faq',
	}),
	schema: z.object({
		question: z.string(),
		answer: z.string(),
		column: z.enum(['left', 'right']),
		order: z.number(),
	}),
});

const pricingPage = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/pricing-page',
	}),
	schema: z.object({
		title: z.string(),
		paragraphs: z.array(z.string()),
	}),
});

const pricing = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/pricing',
	}),
	schema: z.object({
		name: z.string(),
		tagline: z.string(),
		description: z.string(),
		features: z.array(z.string()),
		options: z.array(
			z.object({
				price: z.string(),
				cents: z.string(),
			})
		),
		order: z.number(),
		highlight: z.boolean().default(false),
	}),
});

const homeHero = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/home-hero',
	}),
	schema: z.object({
		backgroundImage: z.string(),
		posterImage: z.string(),
		videoMp4Url: z.string().optional(),
		videoWebmUrl: z.string().optional(),
		backgroundAlt: z.string(),
		logo: z.object({
			src: z.string(),
			alt: z.string(),
			width: z.number().default(300),
			height: z.number().default(300),
		}),
	}),
});

const homeIntro = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/home-intro',
	}),
	schema: z.object({
		titleStart: z.string(),
		titleHighlight: z.string(),
		tagline: z.string(),
		subline: z.string(),
	}),
});

const sharedSectionBackground = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/shared-section-background',
	}),
	schema: z.object({
		image: z.string(),
	}),
});

const homeTrainingInfo = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/home-training-info',
	}),
	schema: z.object({
		title: z.string(),
		intro: z.string(),

		trainingCards: z.array(
			z.object({
				title: z.string(),
				text: z.string(),
			})
		),

		audience: z.object({
			title: z.string(),
			text: z.string(),
		}),

		bring: z.object({
			title: z.string(),
			items: z.array(z.string()),
		}),

		location: z.object({
			title: z.string(),
			addressLabel: z.string(),
			address: z.string(),
			accessLabel: z.string(),
			access: z.string(),
			transportLabel: z.string(),
			transport: z.string(),
			mapAddress: z.string(),
			mapsUrl: z.string(),
		}),

		cta: z.object({
			title: z.string(),
			text: z.string(),
			label: z.string(),
			href: z.string(),
		}),
	}),
});

const homeTimetable = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/home-timetable',
	}),
	schema: z.object({
		title: z.string(),
		intro: z.string().optional(),
		days: z.array(
			z.object({
				dateLabel: z.string(),
				weekday: z.enum([
					'monday',
					'tuesday',
					'wednesday',
					'thursday',
					'friday',
					'saturday',
					'sunday',
				]),
				slots: z.array(
					z.object({
						title: z.string(),
						time: z.string(),
						trainer: z.string(),
						description: z.string().optional(),
						note: z.string().optional(),
					})
				),
			})
		),

		waitlist: z
			.object({
				enabled: z.boolean().default(false),
				title: z.string().optional(),
				text: z.string().optional(),
			})
			.optional(),

		cta: z.object({
			label: z.string(),
			href: z.string(),
		}),
	}),
});

const homeGallery = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/home-gallery',
	}),
	schema: z.object({
		title: z.string(),
		ariaLabel: z.string(),
		images: z.array(
			z.object({
				src: z.string(),
				alt: z.string(),
			})
		),
	}),
});

const homeContactForm = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/home-contact-form',
	}),
	schema: z.object({
		title: z.string(),
		intro: z.string(),

		ageOptions: z.array(z.string()),
		trainingDays: z.array(z.string()),
		experienceOptions: z.array(z.string()),

		messagePlaceholder: z.string(),

		privacy: z.object({
			textBefore: z.string(),
			linkLabel: z.string(),
			href: z.string(),
		}),

		note: z.string(),
		submitLabel: z.string(),

		download: z.object({
			label: z.string(),
			href: z.string(),
		}),
	}),
});

const team = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/team',
	}),
	schema: z.object({
		layoutTitle: z.string(),
		heroTitle: z.string(),
		sectionTitle: z.string(),

		members: z.array(
			z.object({
				name: z.string(),
				role: z.string(),
				image: z.string(),
				alt: z.string(),
			})
		),

		cta: z.object({
			label: z.string(),
			href: z.string(),
			title: z.string().optional(),
			external: z.boolean().default(false),
		}),
	}),
});

const footer = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/footer',
	}),
	schema: z.object({
		brand: z.object({
			title: z.string(),
			descriptionLines: z.array(z.string()),
		}),

		address: z.object({
			name: z.string(),
			lines: z.array(z.string()),
			email: z.string(),
		}),

		legalNotice: z.object({
			before: z.string(),
			linkLabel: z.string(),
			href: z.string(),
			after: z.string(),
		}),

		footerNavigation: z.object({
			title: z.string(),
			ariaLabel: z.string(),
			links: z.array(
				z.object({
					href: z.string(),
					label: z.string(),
				})
			),
		}),

		legalNavigation: z.object({
			title: z.string(),
			links: z.array(
				z.object({
					href: z.string(),
					label: z.string(),
				})
			),
		}),

		social: z.object({
			title: z.string(),
			links: z.array(
				z.object({
					href: z.string(),
					label: z.string(),
					external: z.boolean().default(true),
				})
			),
		}),

		copyright: z.object({
			name: z.string(),
			text: z.string(),
		}),

		credit: z.object({
			before: z.string(),
			after: z.string(),
		}),
	}),
});

const impressum = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/impressum',
	}),
	schema: z.object({
		layoutTitle: z.string(),
		heroTitle: z.string(),
		intro: z.string(),
		buttons: z.array(
			z.object({
				label: z.string(),
				href: z.string(),
				variant: z.enum(['primary', 'secondary']),
			})
		),
	}),
});

const datenschutz = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/datenschutz',
	}),
	schema: z.object({
		layoutTitle: z.string(),
		heroTitle: z.string(),
		intro: z.string(),
		buttons: z.array(
			z.object({
				label: z.string(),
				href: z.string(),
				variant: z.enum(['primary', 'secondary']),
			})
		),
	}),
});

const siteSeo = defineCollection({
	loader: glob({
		pattern: 'index.md',
		base: './src/content/site-seo',
	}),
	schema: z.object({
		siteUrl: z.string(),
		siteName: z.string(),
		defaultTitle: z.string(),
		defaultDescription: z.string(),
		defaultOgImage: z.string(),
		locale: z.string().default('de_DE'),
	}),
});

export const collections = {
	downloads,
	faq,
    pricing,
    pricingPage,
    homeHero,
    homeIntro,
    sharedSectionBackground,
    homeTrainingInfo,
    homeTimetable,
    homeGallery,
    homeContactForm,
    team,
    footer,
    impressum,
    datenschutz,
    siteSeo
};