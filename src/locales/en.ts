// English messages. Must have exactly the same keys as es.ts (checked by a test).
export default {
  common: {
    back: 'Back',
    error: 'Error',
    close: 'Close',
    cancel: 'Cancel',
    copy: 'Copy',
    copied: 'Copied!',
    copyFailed: 'Could not copy',
    optional: 'optional',
    loading: 'Loading...',
    retry: 'Try again',
    opensNewTab: '(opens in a new tab)'
  },
  nav: {
    home: 'Home',
    images: 'Images',
    gallery: 'Gallery',
    gallerySubtitle: 'Get inspired by examples made with DreamDuel. Open one, copy its prompt or create something like it.',
    plan: 'My plan',
    settings: 'Settings',
    main: 'Main navigation',
    skipToContent: 'Skip to content'
  },
  home: {
    hero: {
      badge: 'Fast • Easy • Private',
      heading1: 'Transform your ideas into',
      heading2: 'amazing images',
      description: 'Describe what you imagine and our artificial intelligence turns it into a unique image. Subscribe and create images every day.',
      ctaButton: 'Create Image Now',
      ctaSubscribe: 'See plans'
    },
    features: {
      feature1: {
        title: 'Effortless Creativity',
        description: 'Write your idea in any language and get high-quality images'
      },
      feature2: {
        title: 'Create Every Day',
        description: 'Up to {limit} images a day with your subscription. Failed ones don’t count.',
        descriptionNoLimit: 'Images every day with your subscription. Failed ones don’t count.'
      },
      feature3: {
        title: 'Total Privacy',
        description: 'We don’t keep your images: you download them straight to your device'
      }
    },
    plans: {
      title: 'Plans',
      subtitle: 'One monthly subscription, {limit} images a day. You pay with PayPal and it never renews automatically.',
      subtitleNoLimit: 'One monthly subscription. You pay with PayPal and it never renews automatically.',
      failedFree: 'Failed images don’t count',
      noAutoRenew: 'No automatic renewal',
      cta: 'Subscribe'
    },
    inspiration: {
      title: 'Get inspired',
      subtitle: 'Ready-to-use ideas: open an example and create something like it in one click.',
      seeAll: 'See the whole gallery'
    }
  },
  gallery: {
    filterLabel: 'Filter by category',
    gridLabel: 'Examples',
    openItem: 'View {title}',
    prompt: 'Prompt',
    negativePrompt: 'Negative prompt',
    copyPrompt: 'Copy prompt',
    createLikeThis: 'Create something like this',
    categories: {
      all: 'All',
      portraits: 'Portraits',
      landscapes: 'Landscapes',
      creatures: 'Creatures',
      scenes: 'Scenes'
    },
    items: {
      elvenArcher: {
        title: 'Elven archer',
        alt: 'Elven archer in an emerald hooded cloak in a misty forest at dawn'
      },
      sorceress: {
        title: 'Sorceress',
        alt: 'Sorceress in flowing long robes casting a glowing violet spell'
      },
      steampunkInventor: {
        title: 'Steampunk inventor',
        alt: 'Inventor with brass goggles and a leather apron in her workshop full of gadgets'
      },
      skyIslands: {
        title: 'Sky islands',
        alt: 'Floating islands with waterfalls and a small castle at golden hour among the clouds'
      },
      desertTemple: {
        title: 'Desert temple',
        alt: 'Ancient desert temple under a starry night sky lit by the moon'
      },
      underwaterKingdom: {
        title: 'Underwater kingdom',
        alt: 'Kingdom under the sea with glowing coral and a crystal palace'
      },
      babyDragon: {
        title: 'Baby dragon',
        alt: 'Friendly baby dragon curled on old books in a wizard’s library by candlelight'
      },
      whiteWolf: {
        title: 'White wolf',
        alt: 'White wolf in a snowy pine forest under the northern lights'
      },
      phoenix: {
        title: 'Phoenix',
        alt: 'Giant phoenix with fiery feathers rising over a mountain lake at sunrise'
      },
      knightsDuel: {
        title: 'Knights’ duel',
        alt: 'Two armored knights dueling on a cliff at sunset'
      },
      cyberSamurai: {
        title: 'Cyber samurai',
        alt: 'Samurai in full armor in the rain on a street with purple and pink neon lights'
      },
      fantasyTavern: {
        title: 'Fantasy tavern',
        alt: 'Cozy tavern interior with adventurers around a fireplace'
      }
    }
  },
  seo: {
    home: {
      title: 'AI image generator',
      description: 'Describe what you imagine and DreamDuel turns it into a unique image with artificial intelligence. Monthly subscription, family friendly.'
    },
    images: {
      title: 'Create image',
      description: 'Write your idea, add a reference image if you like and generate a unique AI image.'
    },
    subscribe: {
      title: 'Subscribe',
      description: 'Choose your monthly plan, pay with PayPal and start creating AI images every day.'
    },
    account: {
      title: 'My plan',
      description: 'Check your subscription status, today’s usage and renew your plan.'
    },
    gallery: {
      title: 'Inspiration gallery',
      description: 'Examples made with DreamDuel: copy the prompt or create something like it in one click.'
    },
    settings: {
      title: 'Settings',
      description: 'DreamDuel language and preferences.'
    },
    terms: {
      title: 'Terms of service',
      description: 'DreamDuel terms of service.'
    },
    privacy: {
      title: 'Privacy policy',
      description: 'What data DreamDuel keeps and why.'
    },
    admin: {
      title: 'Admin',
      description: 'Admin panel.'
    }
  },
  subscription: {
    codePlaceholder: 'DD-XXXX-XXXX',
    perMonth: '/month',
    dailyImages: '{limit} images a day',
    periodDays: '{days} days per payment',
    daysLeft: '{days} days left',
    usageToday: 'Today: {used}/{limit}',
    resetsAt: 'Resets at {time}',
    usageLabel: 'Images used today',
    planNames: {
      PE: 'Peru',
      INTL: 'International'
    },
    status: {
      pending: 'Being verified',
      active: 'Active',
      expired: 'Expired',
      rejected: 'Rejected',
      cancelled: 'Cancelled',
      approved: 'Approved'
    },
    notification: {
      title: 'Your DreamDuel subscription is active!',
      body: 'You can start creating images now.'
    },
    panel: {
      title: 'Your subscription',
      noCodeText: 'You need an active subscription to generate images.',
      subscribe: 'Subscribe',
      subscribeFrom: 'Subscribe from {price}/month',
      haveCode: 'I already have a code',
      loadError: 'We couldn’t check your subscription. We’ll try again when you come back to this tab.',
      pendingTitle: 'Your payment is being verified',
      pendingText: 'We’ll let you know when it’s active.',
      paymentLink: 'See payment instructions',
      activeTitle: '{plan} plan',
      manage: 'View my subscription'
    }
  },
  subscribe: {
    title: 'Subscribe to DreamDuel',
    subtitle: 'Choose your plan, get your code and pay with PayPal.',
    tabNew: 'New subscription',
    tabCode: 'I already have a code',
    choosePlan: 'Choose your plan',
    chargedAs: 'Charged as {amount} USD on PayPal',
    paypalManual: 'PayPal payment, verified by hand',
    emailLabel: 'Your email',
    emailHint: 'So we can tell you when it’s active.',
    emailPlaceholder: "you{'@'}email.com",
    emailInvalid: 'Check the email: it doesn’t look valid.',
    getCode: 'Get my code',
    creating: 'Creating your code...',
    haveCodeLabel: 'Your subscription code',
    haveCodeHint: 'Format DD-XXXX-XXXX. You can paste it as is.',
    verify: 'Verify',
    verifying: 'Verifying...'
  },
  payment: {
    title: 'Complete your payment',
    subtitle: 'Follow these 3 steps. Your code is your subscription: keep it safe.',
    codeLabel: 'Your subscription code',
    renewalCodeLabel: 'Renew with the same code',
    copyCode: 'Copy code',
    amountLabel: 'Amount to pay:',
    renewalAddsDays: 'The days are added to the ones you have left: renewing early costs you nothing.',
    step1Title: 'Copy your code',
    step1Text: 'You’ll need it in the next step.',
    step2Title: 'Pay {amount} on PayPal',
    step2Before: 'PayPal opens in a new tab.',
    step2Emphasis: 'Paste your code in the payment note.',
    payWithPaypal: 'Pay on PayPal',
    paypalUnavailable: 'The payment link is not available right now. Please write to {email}.',
    step3Title: 'Wait for verification',
    step3Text: 'We check every payment by hand. Hours: {hours}. {wait}.',
    goodsAndServicesTip: 'Tip: if PayPal asks for the payment type, choose "Goods and services".',
    waiting: 'Waiting for verification...',
    waitingText: 'You can close this page: your code stays saved on this device.',
    expiresAt: 'If you don’t pay before {date}, you’ll need to request a new payment.',
    notifyMe: 'Notify me',
    notifyOn: 'We’ll send you a notification when it’s active.',
    activatedTitle: 'Your subscription is active!',
    renewedTitle: 'Renewal confirmed!',
    activatedText: 'You can start creating images now.',
    startCreating: 'Start creating'
  },
  account: {
    title: 'My subscription',
    summary: 'Subscription summary',
    codeLabel: 'Code',
    showCode: 'Show',
    hideCode: 'Hide',
    plan: 'Plan',
    expiresOn: 'Expires on',
    expiredOn: 'Expired on',
    daysLeft: 'Days left',
    statusTitle: {
      expired: 'Your subscription expired',
      rejected: 'The payment was rejected',
      cancelled: 'The subscription was cancelled'
    },
    statusText: {
      expired: 'Renew it with the same code to keep creating.',
      rejected: 'We couldn’t validate your payment. Get a new code or write to {email}.',
      cancelled: 'This code can no longer be used. Get a new code or write to {email}.'
    },
    newCode: 'Get a new code',
    contactSupport: 'Contact support',
    renewTitle: 'Renew',
    renewText: 'Pay again with the same code. The days are added to the ones you have left.',
    renew: 'Renew',
    renewalPending: 'Renewal waiting for payment',
    forget: 'Forget code on this device',
    forgetTitle: 'Forget the code?',
    forgetText: 'It will be removed from this device, but the subscription still exists. Save it first if you’ll need it.',
    forgetConfirm: 'Forget code'
  },
  imageGenerator: {
    title: 'AI Image Generator',
    subtitle: 'Create unique images with artificial intelligence',
    step1: '1. Upload your reference image',
    step2: '2. Generation Options',
    promptLabel: 'Prompt (Description)',
    promptRequired: '*',
    promptWarning: 'ANY LANGUAGE. WE IMPROVE IT AUTOMATICALLY',
    promptPlaceholder: 'Example: a woman with long curly hair, smiling, in a garden with flowers...',
    promptTip: '💡 Describe your image in any language. We’ll improve the prompt automatically.',
    charCount: '{count}/{max}',
    negativePromptLabel: 'Negative Prompt (What to avoid)',
    negativePromptWarning: 'DO NOT LEAVE THIS SPACE BLANK (ENGLISH ONLY)',
    negativePromptPlaceholder: 'Example: blurry, low quality, distorted, poorly drawn...',
    negativePromptTip: '💡 Write what you don’t want to see in English, separated by commas.',
    generateButton: 'Generate Image',
    generating: 'Generating Image...',
    progress: {
      m1: 'Waking up the image server. The first image can take 1 to 3 minutes.',
      m2: 'Reading your description…',
      m3: 'Mixing colors, lights and shapes…',
      m4: 'Adding the finishing touches…',
      m5: 'Still working. Don’t close this tab.',
      m6: 'Almost there. Thanks for your patience.'
    },
    lastResult: {
      button: 'See my last image'
    },
    closeConfirm: {
      title: 'Close without downloading?',
      text: 'We don’t keep your images on our servers. If you close without downloading it, you can only see it again from this browser with "See my last image", until you generate another one.',
      confirm: 'Close without downloading',
      cancel: 'Keep viewing'
    },
    retry: 'Try again',
    needsActive: 'You need an active subscription to generate.',
    helpButton: 'HELP',
    helpModalTitle: 'How to use the Generator',
    helpStep1: '1. Subscribe from My plan: choose your plan and get your DD-XXXX-XXXX code.',
    helpStep2: '2. Pay with PayPal with your code in the note. Once we verify the payment, your subscription is active for {days} days.',
    helpStep3: '3. Upload an optional reference image to guide the AI.',
    helpStep4: '4. Describe what you want in the Prompt (any language) and what you DON’T want in the Negative Prompt.',
    helpStep5: '5. Click Generate. You have {limit} images a day and failed ones don’t count.',
    helpStep6: '6. Download your image: we don’t keep it.',
    quotaNotice: 'Only images that are generated successfully count.',
    uploadClick: 'Click to upload an image',
    maxSize: 'PNG, JPG or WEBP (max. 5 MB)',
    removeImage: 'Remove image',
    referencePreviewAlt: 'Reference image preview',
    resultModal: {
      title: 'Image Generated!',
      subtitle: 'Your creation is ready to download',
      promptUsed: 'Prompt used',
      downloadButton: 'Download Image',
      warningTitle: 'Don’t forget to download your image!',
      warningText: 'The image will only be available in this window. Download it now to keep it.'
    },
    helpModalClose: 'Got it!',
    errors: {
      dailyLimit: 'You used your {limit} images for today; it resets at {time}.',
      dailyLimitNoCount: 'You reached today’s image limit; it resets at {time}.',
      deviceLimit: 'This code is already used on {max} devices, the maximum allowed. If you need to free one up, write to us at {email}.'
    }
  },
  errors: {
    GENERIC: 'Something went wrong. Please try again in a moment. If it keeps happening, write to {email}.',
    VALIDATION_ERROR: 'Some of the data is not valid. Check it and try again.',
    CONTENT_NOT_ALLOWED: 'That content is not allowed: DreamDuel is suitable for all audiences. Nothing was deducted from your quota.',
    INVALID_CODE: 'The code must have the format DD-XXXX-XXXX.',
    SUBSCRIPTION_NOT_FOUND: 'We couldn’t find a subscription with that code.',
    PAYMENT_PENDING: 'Your payment is still being verified. We’ll let you know when it’s active.',
    SUBSCRIPTION_EXPIRED: 'Your subscription has expired. Renew it to keep creating.',
    SUBSCRIPTION_INVALID: 'This subscription is no longer valid. Get a new code or write to {email}.',
    DEVICE_LIMIT: 'This code is already used on the maximum number of devices. Write to {email} if you need to free one up.',
    PAYMENTS_NOT_CONFIGURED: 'Payments are not available right now. Please try again later or write to {email}.',
    DAILY_LIMIT_REACHED: 'You reached today’s image limit. Come back tomorrow.',
    TOO_MANY_CONCURRENT: 'You already have a generation in progress. Wait for it to finish before starting another.',
    GENERATION_FAILED: 'The image could not be generated. It was not deducted from your quota.',
    SERVICE_NOT_CONFIGURED: 'The generator is not available right now. Please try again later.',
    REFERENCE_IMAGE_NOT_FOUND: 'The reference image expired. Please upload it again.',
    INVALID_UPLOAD_ID: 'The reference image is not valid. Please upload it again.',
    FILE_TOO_LARGE: 'The image is too large. Maximum size: 5 MB.',
    UNSUPPORTED_IMAGE: 'Only JPEG, PNG or WEBP images are accepted.',
    IMAGE_TOO_LARGE: 'The image has too many pixels. Try a smaller one.',
    EMPTY_FILE: 'The file is empty.',
    REQUEST_TOO_LARGE: 'The request is too large.',
    RATE_LIMITED: 'Too many attempts in a row. Wait a moment and try again.',
    INTERNAL_ERROR: 'There was a server error. Please try again in a moment. If it keeps happening, write to {email}.',
    UNAUTHORIZED: 'Invalid or expired admin token.',
    ADMIN_DISABLED: 'The admin panel is not configured on the server.',
    PAYMENT_NOT_FOUND: 'That payment does not exist.',
    PAYMENT_NOT_PENDING: 'That payment is no longer pending.',
    TXN_ALREADY_USED: 'That PayPal transaction ID has already been used.',
    AMOUNT_MISMATCH: 'The amount received is lower than the plan price. Change the plan or reject the payment.',
    SUBSCRIPTION_INVALID_STATE: 'That can’t be done with a subscription in this state.',
    NETWORK_ERROR: 'Can’t reach the server. Check your connection and try again.',
    TIMEOUT: 'The server took too long to respond. Please try again.',
    ABORTED: 'The request was cancelled.',
    INVALID_RESPONSE: 'The server sent an unexpected response. Please try again.'
  },
  admin: {
    title: 'Administration',
    logout: 'Log out',
    refresh: 'Refresh',
    loadMore: 'Load more',
    noteLabel: 'Note (optional)',
    daysLabel: 'Days (1 to 365)',
    daysInvalid: 'Enter a whole number between 1 and 365.',
    login: {
      title: 'Admin panel',
      text: 'Paste the ADMIN_TOKEN. It is kept only in this tab and deleted when you close it.',
      tokenLabel: 'Admin token',
      submit: 'Log in',
      required: 'Paste the token to log in.'
    },
    tabs: {
      payments: 'Payments',
      subscriptions: 'Subscriptions',
      manual: 'Create manually',
      stats: 'Stats'
    },
    payments: {
      count: 'Pending payments: {n}',
      empty: 'There are no pending payments.'
    },
    kind: {
      new: 'New',
      renewal: 'Renewal'
    },
    age: {
      minutes: '{m} min ago',
      hours: '{h} h {m} min ago',
      days: '{d} d {h} h ago'
    },
    cols: {
      code: 'Code',
      plan: 'Plan',
      kind: 'Type',
      amount: 'Expected amount',
      age: 'Age',
      contact: 'Contact',
      actions: 'Actions'
    },
    approve: {
      action: 'Approve',
      title: 'Approve payment',
      expected: 'expected {amount}',
      txnLabel: 'PayPal transaction ID',
      txnRequired: 'The transaction ID is required.',
      txnInvalid: 'It must have 6 to 64 letters, numbers or hyphens.',
      amountLabel: 'Amount received (USD)',
      amountRequired: 'The amount received is required.',
      amountInvalid: 'Enter an amount greater than 0, with up to 2 decimals.',
      planLabel: 'Plan',
      planHint: 'Change it if the payment doesn’t match the chosen plan (e.g. PE paid from outside Peru).',
      submit: 'Approve and activate',
      done: 'Payment for {code} approved.'
    },
    reject: {
      action: 'Reject',
      title: 'Reject the payment?',
      text: 'The payment for {code} will be rejected. If it was a new subscription, the code will stop working.',
      done: 'Payment for {code} rejected.'
    },
    subs: {
      searchLabel: 'Search by code or contact',
      statusLabel: 'Status',
      allStatuses: 'All statuses',
      search: 'Search',
      count: 'Results: {n}',
      until: 'until {date}',
      extend: 'Extend',
      resetDevices: 'Reset devices',
      cancel: 'Cancel subscription',
      extended: '{code} extended by {days} days.',
      cancelled: '{code} cancelled.',
      reset: '{code}: {n} devices freed.',
      confirm: {
        extend: { title: 'Extend subscription', text: 'How many days do you want to add to {code}?', action: 'Extend' },
        cancel: { title: 'Cancel the subscription?', text: '{code} will stop working and its pending payment will be rejected.', action: 'Cancel subscription' },
        reset: { title: 'Reset devices?', text: 'All devices of {code} will be freed.', action: 'Reset' }
      }
    },
    manual: {
      text: 'Create an already active subscription, as a courtesy or compensation.',
      contactLabel: 'Contact (optional)',
      submit: 'Create subscription',
      created: 'Code created'
    },
    stats: {
      active: 'Active · {plan}',
      revenueMonth: 'Revenue this month (USD)',
      imagesToday: 'Images today',
      pending: 'Pending payments',
      expiring: 'Expire within 3 days',
      expiringList: 'Expiring soon',
      byDay: 'Revenue and images by day',
      day: 'Day',
      revenue: 'Revenue (USD)',
      images: 'Images'
    }
  },
  settings: {
    title: 'Settings',
    preferences: {
      title: 'Preferences',
      language: 'Language',
      languageDesc: 'Select your preferred language',
      languageChanged: 'Language changed to English'
    },
    legal: {
      title: 'Legal & Support',
      terms: 'Terms and Conditions',
      privacy: 'Privacy Policy',
      about: 'About DreamDuel'
    },
    subscription: {
      title: 'Subscription',
      manage: 'My subscription',
      subscribe: 'Subscribe',
      forgotten: 'Code forgotten on this device'
    }
  },
  legal: {
    lastUpdated: 'Last updated',
    contact: 'Contact',
    language: 'Language',
    // TODO(legal): this whole block is a draft written from how the app works.
    // A lawyer must review it before publishing. The most sensitive points carry their own TODO.
    terms: {
      title: 'Terms of service',
      section1: {
        title: 'Acceptance',
        content: 'By using DreamDuel you accept these terms. If you disagree with any of them, do not use the service. DreamDuel has no accounts or passwords: your subscription is identified only by a code.'
      },
      section2: {
        title: 'The service',
        content: 'DreamDuel generates images with artificial intelligence from a description and, optionally, a reference image. Images are delivered straight to your browser for you to download; we do not keep them on our servers. We may change, pause or discontinue features of the service.'
      },
      section3: {
        title: 'Monthly subscription and payment',
        // TODO(legal): confirm the 30 days and the 48-hour window match the backend configuration.
        content: 'Access is by monthly subscription. You pay with PayPal the amount of the plan you choose, shown on the subscription page before you pay. Our team validates every payment by hand: the subscription becomes active when we validate it and lasts 30 days from then. There is no automatic renewal and no recurring charge: to keep using DreamDuel, you renew by paying again from “My plan”. If a payment is not received or cannot be validated within 48 hours, the request expires.'
      },
      section4: {
        title: 'Usage limit',
        content: 'Each subscription includes up to 20 images a day. Failed generations do not count towards the limit. The counter resets at midnight Lima time (UTC-5). A subscription can be used on up to 3 active devices at a time.'
      },
      section5: {
        title: 'Your code',
        // TODO(legal): review liability for shared or leaked codes.
        content: 'Your code is the only key to your subscription. Keep it private: anyone who has it can use your daily quota. If you lose it, write to {support} with your PayPal transaction ID and we will help you recover it.'
      },
      section6: {
        title: 'Family-friendly content',
        // TODO(legal): review cancellation without refund for breaches.
        content: 'DreamDuel is family friendly. You may not generate or try to generate nudity or sexual content, graphic violence, content involving minors inappropriately, hate speech, harassment, illegal content, or images that impersonate real people or infringe third-party rights. Automatic filters may block descriptions or images. We may cancel subscriptions that break this policy.'
      },
      section7: {
        title: 'Generated images',
        // TODO(legal): ownership of AI-generated images varies by country; review the wording.
        content: 'You may use the images you generate, including commercially, to the extent applicable law allows. You are responsible for how you use them and for not infringing third-party rights. Any reference image you upload must be yours or used with permission.'
      },
      section8: {
        title: 'Refunds',
        // TODO(legal): define the refund policy and how it fits Peru’s Consumer Protection Code and other applicable laws.
        content: 'If your payment cannot be validated (for example, because the amount does not match the plan), we return it through PayPal. Once the subscription is active, if the service did not work for reasons attributable to us, you can ask for a proportional refund by writing to {support} within 7 days, with your code and PayPal transaction ID. We review every case.'
      },
      section9: {
        title: 'Support',
        content: 'For any question about payments, your code or the service, write to {support}. We answer during the support hours shown on the subscription page.'
      },
      section10: {
        title: 'Availability and liability',
        // TODO(legal): review the limitation of liability.
        content: 'The service is provided “as is”. There may be interruptions, and the first image after a while without use can take 1 to 3 minutes. AI results may not match your description exactly. To the extent the law allows, we are not liable for indirect damages arising from use of the service.'
      },
      section11: {
        title: 'Changes and governing law',
        // TODO(legal): complete the governing law and jurisdiction.
        content: 'We may update these terms; the date of the last update is shown above. If the changes are significant, we will announce them in the app. These terms are governed by the laws of the Republic of Peru.'
      }
    },
    privacy: {
      title: 'Privacy policy',
      section1: {
        title: 'Controller',
        // TODO(legal): add the name or company name, ID or tax number (RUC) and address of the data controller.
        content: 'DreamDuel is responsible for the data described in this policy. For any privacy question, write to {support}.'
      },
      section2: {
        title: 'What data we keep',
        content: 'There are no accounts or passwords. We only keep: your subscription code, its plan, status and dates; the contact email, if you choose to give it; how many images you generate each day; for each payment, the PayPal transaction ID, the amount received and the dates; and a device identifier, which is a random number created by your browser, with the date it was last used, to apply the device limit. We never receive your card details: PayPal processes the payment and shows us the payer’s name and email as part of the transaction.'
      },
      section3: {
        title: 'Images and descriptions',
        // TODO(legal): confirm with the generation provider whether it keeps logs of descriptions or images.
        content: 'The reference image you upload is kept temporarily only to generate your image and is deleted once used or, at most, one hour later. Generated images are not kept on our servers: they are sent to your browser. Your description and reference image are sent to our generation provider only to create the image.'
      },
      section4: {
        title: 'Data on your device',
        content: 'Your browser keeps your code, your language and the device identifier, so you do not have to type them every time. It also keeps your last generated image, so you can see it again with “See my last image”; that copy never leaves your device. You can delete the code from Settings with “Forget code”, and everything else by clearing the site data in your browser.'
      },
      section5: {
        title: 'What we use it for',
        content: 'To provide the service: validate your payments, activate and renew your subscription, apply the daily and device limits, answer your support requests and prevent fraud and abuse. We do not sell your data or use it for advertising.'
      },
      section6: {
        title: 'Who we share it with',
        // TODO(legal): review the list of providers and international data transfers.
        content: 'Only with the providers we need to run: hosting for the website and the API, the image generation server provider, PayPal for payments and Microsoft Clarity to understand how the website is used (pages visited, clicks, browser type and IP address). Some of these providers are outside your country. We may also share data when the law requires it.'
      },
      section7: {
        title: 'Analytics (Microsoft Clarity)',
        // TODO(legal): confirm whether an analytics cookie notice or consent is required before loading Clarity.
        content: 'We use Microsoft Clarity to understand how the website is used and improve it. Clarity collects the pages you visit, clicks, scrolling and mouse movements, the device and browser type, and an approximate location from your IP address, and uses them to build heatmaps and anonymous session recordings. All text fields (your description, your subscription code and your email) are masked and never sent, and so are your code, your descriptions and your images when they appear on screen. Clarity is not loaded in the admin panel. It uses Microsoft’s own cookies; Microsoft processes the data under its privacy statement.'
      },
      section8: {
        title: 'How long we keep it',
        // TODO(legal): define retention periods for subscriptions, payments and usage data.
        content: 'The reference image, one hour at most. Subscription and daily usage data, while the subscription exists and for a reasonable time afterwards to handle claims. Payment data, for as long as accounting and tax obligations require.'
      },
      section9: {
        title: 'Your rights',
        // TODO(legal): review the procedure under Peru’s Personal Data Protection Law No. 29733 and other applicable laws.
        content: 'You can ask to access, correct or delete your data, or object to its use, by writing to {support} with your subscription code. If you delete your data, the subscription stops working.'
      },
      section10: {
        title: 'Minors',
        // TODO(legal): define the minimum age and parental consent.
        content: 'The content is family friendly, but payment must be made by an adult or with the permission of a parent or guardian.'
      },
      section11: {
        title: 'Changes',
        content: 'We may update this policy; the date of the last update is shown above. If the changes are significant, we will announce them in the app.'
      }
    }
  }
};
