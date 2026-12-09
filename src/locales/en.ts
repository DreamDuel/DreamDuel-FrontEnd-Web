// English messages. Must have exactly the same keys as es.ts (checked by a test).
export default {
  common: {
    back: 'Back',
    error: 'Error',
    close: 'Close'
  },
  nav: {
    home: 'Home',
    images: 'Images',
    gallery: 'Gallery',
    gallerySubtitle: 'Get inspired by the best creations made in DreamDuel. Coming soon...',
    settings: 'Settings'
  },
  home: {
    hero: {
      badge: 'Fast • Easy • Private',
      heading1: 'Transform your ideas into',
      heading2: 'amazing images',
      description: 'Describe what you imagine and our artificial intelligence turns it into a unique image in seconds.',
      ctaButton: 'Create Image Now'
    },
    features: {
      feature1: {
        title: 'Effortless Creativity',
        description: 'Write your idea in any language and get high-quality images'
      },
      feature2: {
        title: 'Super Fast',
        description: 'Generate images in seconds, not minutes'
      },
      feature3: {
        title: 'Total Privacy',
        description: 'We don’t keep your images: you download them straight to your device'
      }
    }
  },
  subscription: {
    codePlaceholder: 'DD-XXXX-XXXX'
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
    retry: 'Try again',
    codeLabel: 'Your subscription code',
    helpButton: 'HELP',
    helpModalTitle: 'How to use the Generator',
    helpStep1: '1. Upload an optional reference image to base the result on.',
    helpStep2: '2. Describe your image in the Prompt (any language).',
    helpStep3: '3. Describe what you DON’T want in the Negative Prompt.',
    helpStep4: '4. You need an active subscription: your DD-XXXX-XXXX code.',
    helpStep5: '5. Click Generate and wait for the magic.',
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
    helpModalClose: 'Got it!'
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
