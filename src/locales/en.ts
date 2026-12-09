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
    paypalUnavailable: 'The payment link is not available right now. Please contact support.',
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
      rejected: 'We couldn’t validate your payment. Get a new code or contact support.',
      cancelled: 'This code can no longer be used. Get a new code or contact support.'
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
    GENERIC: 'Something went wrong. Please try again in a moment.',
    VALIDATION_ERROR: 'Some of the data is not valid. Check it and try again.',
    CONTENT_NOT_ALLOWED: 'That content is not allowed: DreamDuel is suitable for all audiences. Nothing was deducted from your quota.',
    INVALID_CODE: 'The code must have the format DD-XXXX-XXXX.',
    SUBSCRIPTION_NOT_FOUND: 'We couldn’t find a subscription with that code.',
    PAYMENT_PENDING: 'Your payment is still being verified. We’ll let you know when it’s active.',
    SUBSCRIPTION_EXPIRED: 'Your subscription has expired. Renew it to keep creating.',
    SUBSCRIPTION_INVALID: 'This subscription is no longer valid. Get a new code or contact us.',
    DEVICE_LIMIT: 'This code is already used on the maximum number of devices. Contact support if you need to free one up.',
    PAYMENTS_NOT_CONFIGURED: 'Payments are not available right now. Please try again later.',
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
    INTERNAL_ERROR: 'There was a server error. Please try again in a moment.',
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
    terms: {
      title: 'Terms and Conditions',
      section1: {
        title: 'Acceptance of Terms',
        content: 'By accessing and using DreamDuel, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should not use our service.'
      },
      section2: {
        title: 'Service Description',
        content: 'DreamDuel is a subscription-based AI image generation service. Generated images are downloaded directly and we do not store them on our servers. We reserve the right to modify or discontinue the service at any time.'
      },
      section3: {
        title: 'Subscription and Code',
        content: 'Your subscription is identified by a code. You are responsible for keeping it private, as anyone who has it can use your quota. If a generation fails, it does not count towards your quota. You must be at least 13 years old to use this service.'
      },
      section4: {
        title: 'Generated Images and Rights',
        content: 'Images generated through our service are downloaded directly by you and are not stored on our servers. You retain all rights to the images you generate and download. You are responsible for the use of generated images and must ensure you do not infringe on third-party rights.'
      },
      section5: {
        title: 'Prohibited Conduct',
        content: 'DreamDuel is a service suitable for all audiences. You must not use it to generate illegal, sexual or explicit, offensive, harassing or violent content, or content that infringes on third-party rights. We reserve the right to cancel the subscriptions of anyone who violates these terms. Use of the service must comply with all applicable laws.'
      },
      section6: {
        title: 'Intellectual Property',
        content: 'All content, features, and functionality of the service are the exclusive property of DreamDuel and are protected by copyright, trademarks, and other intellectual property laws.'
      },
      section7: {
        title: 'Limitation of Liability',
        content: 'DreamDuel is provided "as is" without warranties of any kind. We will not be liable for indirect, incidental, or consequential damages resulting from the use or inability to use the service.'
      }
    },
    privacy: {
      title: 'Privacy Policy',
      section1: {
        title: 'Information We Collect',
        content: 'We keep your subscription code and its daily usage. The reference image you upload is used temporarily to generate your image, and we do not store generated images, as they are downloaded directly to your device. We also automatically collect information about your use of the service, such as IP address, browser type and pages visited, through analytics tools such as Microsoft Clarity.'
      },
      section2: {
        title: 'Use of Information',
        content: 'We use your information to provide and maintain the image generation service, validate your subscription, improve our service and protect platform security. We do not use the images you generate for any purpose, as we do not store them.'
      },
      section3: {
        title: 'Sharing Information',
        content: 'We do not sell your personal information. We may share your information with service providers who help us operate the platform, when required by law, or with your consent.'
      },
      section4: {
        title: 'Cookies and Similar Technologies',
        content: 'We use cookies and similar technologies to remember your preferences, understand how you use the service, and improve your experience. You can set your browser to reject cookies, but this may affect service functionality.'
      },
      section5: {
        title: 'Data Security',
        content: 'We implement technical and organizational security measures to protect your personal information. However, no method of Internet transmission is 100% secure, so we cannot guarantee absolute security.'
      },
      section6: {
        title: 'Your Rights',
        content: 'You have the right to access, correct, delete, or transfer your personal information. You may also object to the processing of your data or request its limitation. Contact us to exercise these rights.'
      }
    }
  }
};
