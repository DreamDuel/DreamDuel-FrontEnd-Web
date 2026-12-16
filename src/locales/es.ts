// Mensajes en español. en.ts debe tener exactamente las mismas claves (lo comprueba un test).
// Evita los caracteres especiales de vue-i18n en los textos: arroba, barra vertical y llaves sueltas.
export default {
  common: {
    back: 'Volver',
    error: 'Error',
    close: 'Cerrar',
    cancel: 'Cancelar',
    copy: 'Copiar',
    copied: '¡Copiado!',
    copyFailed: 'No se pudo copiar',
    optional: 'opcional',
    loading: 'Cargando...',
    retry: 'Reintentar',
    opensNewTab: '(se abre en una pestaña nueva)'
  },
  nav: {
    home: 'Inicio',
    images: 'Imágenes',
    gallery: 'Galería',
    gallerySubtitle: 'Inspírate con ejemplos hechos en DreamDuel. Abre uno, copia su prompt o crea algo así.',
    plan: 'Mi plan',
    settings: 'Configuración',
    main: 'Navegación principal',
    skipToContent: 'Saltar al contenido'
  },
  home: {
    hero: {
      badge: 'Rápido • Fácil • Privado',
      heading1: 'Transforma tus ideas en',
      heading2: 'imágenes increíbles',
      description: 'Describe lo que imaginas y nuestra inteligencia artificial lo convierte en una imagen única. Suscríbete y crea imágenes todos los días.',
      ctaButton: 'Crear Imagen Ahora',
      ctaSubscribe: 'Ver planes'
    },
    features: {
      feature1: {
        title: 'Creatividad Sin Esfuerzo',
        description: 'Escribe tu idea en cualquier idioma y obtén imágenes de alta calidad'
      },
      feature2: {
        title: 'Crea Todos los Días',
        description: 'Hasta {limit} imágenes al día con tu suscripción. Las que fallan no cuentan.',
        descriptionNoLimit: 'Imágenes todos los días con tu suscripción. Las que fallan no cuentan.'
      },
      feature3: {
        title: 'Privacidad Total',
        description: 'No guardamos tus imágenes: las descargas directamente a tu dispositivo'
      }
    },
    plans: {
      title: 'Planes',
      subtitle: 'Una suscripción mensual, {limit} imágenes al día. Pagas por PayPal y sin renovación automática.',
      subtitleNoLimit: 'Una suscripción mensual. Pagas por PayPal y sin renovación automática.',
      failedFree: 'Las imágenes que fallan no cuentan',
      noAutoRenew: 'Sin renovación automática',
      cta: 'Suscribirme'
    },
    inspiration: {
      title: 'Inspírate',
      subtitle: 'Ideas listas para usar: abre un ejemplo y crea algo así con un clic.',
      seeAll: 'Ver toda la galería'
    }
  },
  gallery: {
    filterLabel: 'Filtrar por categoría',
    gridLabel: 'Ejemplos',
    openItem: 'Ver {title}',
    prompt: 'Prompt',
    negativePrompt: 'Prompt negativo',
    copyPrompt: 'Copiar prompt',
    createLikeThis: 'Crear algo así',
    categories: {
      all: 'Todas',
      portraits: 'Retratos',
      landscapes: 'Paisajes',
      creatures: 'Criaturas',
      scenes: 'Escenas'
    },
    items: {
      elvenArcher: {
        title: 'Arquera élfica',
        alt: 'Arquera élfica con capa verde esmeralda con capucha en un bosque con niebla al amanecer'
      },
      sorceress: {
        title: 'Hechicera',
        alt: 'Hechicera con túnica larga lanzando un hechizo violeta brillante'
      },
      steampunkInventor: {
        title: 'Inventora steampunk',
        alt: 'Inventora con gafas de latón y delantal de cuero en su taller lleno de artilugios'
      },
      skyIslands: {
        title: 'Islas en el cielo',
        alt: 'Islas flotantes con cascadas y un pequeño castillo al atardecer entre nubes'
      },
      desertTemple: {
        title: 'Templo del desierto',
        alt: 'Templo antiguo en el desierto bajo un cielo estrellado iluminado por la luna'
      },
      underwaterKingdom: {
        title: 'Reino submarino',
        alt: 'Reino bajo el mar con corales luminosos y un palacio de cristal'
      },
      babyDragon: {
        title: 'Dragón bebé',
        alt: 'Dragón bebé amigable acurrucado sobre libros antiguos en la biblioteca de un mago, a la luz de las velas'
      },
      whiteWolf: {
        title: 'Lobo blanco',
        alt: 'Lobo blanco en un bosque de pinos nevado bajo una aurora boreal'
      },
      phoenix: {
        title: 'Fénix',
        alt: 'Fénix gigante de plumas de fuego elevándose sobre un lago de montaña al amanecer'
      },
      knightsDuel: {
        title: 'Duelo de caballeros',
        alt: 'Dos caballeros con armadura en duelo sobre un acantilado al atardecer'
      },
      cyberSamurai: {
        title: 'Samurái cyberpunk',
        alt: 'Samurái con armadura completa bajo la lluvia en una calle con luces de neón moradas y rosas'
      },
      fantasyTavern: {
        title: 'Taberna de fantasía',
        alt: 'Interior acogedor de una taberna con aventureros alrededor de una chimenea'
      }
    }
  },
  seo: {
    home: {
      title: 'Generador de imágenes con IA',
      description: 'Describe lo que imaginas y DreamDuel lo convierte en una imagen única con inteligencia artificial. Suscripción mensual, apta para todo público.'
    },
    images: {
      title: 'Crear imagen',
      description: 'Escribe tu idea, añade una imagen de referencia si quieres y genera una imagen única con IA.'
    },
    subscribe: {
      title: 'Suscribirme',
      description: 'Elige tu plan mensual, paga con PayPal y empieza a crear imágenes con IA todos los días.'
    },
    account: {
      title: 'Mi plan',
      description: 'Consulta el estado de tu suscripción, tu uso de hoy y renueva tu plan.'
    },
    gallery: {
      title: 'Galería de inspiración',
      description: 'Ejemplos de imágenes hechas con DreamDuel: copia el prompt o crea algo así con un clic.'
    },
    settings: {
      title: 'Configuración',
      description: 'Idioma y preferencias de DreamDuel.'
    },
    terms: {
      title: 'Términos de servicio',
      description: 'Términos de servicio de DreamDuel.'
    },
    privacy: {
      title: 'Política de privacidad',
      description: 'Qué datos guarda DreamDuel y para qué.'
    },
    admin: {
      title: 'Admin',
      description: 'Panel de administración.'
    }
  },
  subscription: {
    codePlaceholder: 'DD-XXXX-XXXX',
    perMonth: '/mes',
    dailyImages: '{limit} imágenes al día',
    periodDays: '{days} días por pago',
    daysLeft: '{days} días restantes',
    usageToday: 'Hoy: {used}/{limit}',
    resetsAt: 'Se reinicia a las {time}',
    usageLabel: 'Imágenes usadas hoy',
    planNames: {
      PE: 'Perú',
      INTL: 'Internacional'
    },
    status: {
      pending: 'En verificación',
      active: 'Activa',
      expired: 'Vencida',
      rejected: 'Rechazada',
      cancelled: 'Cancelada',
      approved: 'Aprobado'
    },
    notification: {
      title: '¡Tu suscripción de DreamDuel está activa!',
      body: 'Ya puedes crear imágenes.'
    },
    panel: {
      title: 'Tu suscripción',
      noCodeText: 'Necesitas una suscripción activa para generar imágenes.',
      subscribe: 'Suscríbete',
      subscribeFrom: 'Suscríbete desde {price}/mes',
      haveCode: 'Ya tengo un código',
      loadError: 'No pudimos comprobar tu suscripción. Lo reintentaremos al volver a esta pestaña.',
      pendingTitle: 'Tu pago está en verificación',
      pendingText: 'Te avisaremos cuando se active.',
      paymentLink: 'Ver instrucciones de pago',
      activeTitle: 'Plan {plan}',
      manage: 'Ver mi suscripción'
    }
  },
  subscribe: {
    title: 'Suscríbete a DreamDuel',
    subtitle: 'Elige tu plan, recibe tu código y paga por PayPal.',
    tabNew: 'Nueva suscripción',
    tabCode: 'Ya tengo un código',
    choosePlan: 'Elige tu plan',
    chargedAs: 'Se cobra como {amount} USD en PayPal',
    paypalManual: 'Pago por PayPal con verificación manual',
    emailLabel: 'Tu email',
    emailHint: 'Para avisarte cuando se active.',
    emailPlaceholder: "tu{'@'}correo.com",
    emailInvalid: 'Revisa el email: no parece válido.',
    getCode: 'Obtener mi código',
    creating: 'Creando tu código...',
    haveCodeLabel: 'Tu código de suscripción',
    haveCodeHint: 'Formato DD-XXXX-XXXX. Puedes pegarlo tal cual.',
    verify: 'Verificar',
    verifying: 'Verificando...'
  },
  payment: {
    title: 'Completa tu pago',
    subtitle: 'Sigue estos 3 pasos. Tu código es tu suscripción: guárdalo.',
    codeLabel: 'Tu código de suscripción',
    renewalCodeLabel: 'Renueva con el mismo código',
    copyCode: 'Copiar código',
    amountLabel: 'Monto a pagar:',
    renewalAddsDays: 'Los días se suman a los que te quedan: no pierdes nada por renovar antes.',
    step1Title: 'Copia tu código',
    step1Text: 'Lo necesitas en el siguiente paso.',
    step2Title: 'Paga {amount} en PayPal',
    step2Before: 'Se abre PayPal en una pestaña nueva.',
    step2Emphasis: 'Pega tu código en la nota del pago.',
    payWithPaypal: 'Pagar en PayPal',
    paypalUnavailable: 'El enlace de pago no está disponible ahora mismo. Escríbenos a {email}.',
    step3Title: 'Espera la verificación',
    step3Text: 'Revisamos cada pago a mano. Horario: {hours}. {wait}.',
    goodsAndServicesTip: 'Consejo: si PayPal te pregunta el tipo de pago, elige "Bienes y servicios".',
    waiting: 'Esperando verificación...',
    waitingText: 'Puedes cerrar esta página: tu código queda guardado en este dispositivo.',
    expiresAt: 'Si no pagas antes del {date}, tendrás que pedir un pago nuevo.',
    notifyMe: 'Avisarme con una notificación',
    notifyOn: 'Te enviaremos una notificación cuando se active.',
    activatedTitle: '¡Tu suscripción está activa!',
    renewedTitle: '¡Renovación confirmada!',
    activatedText: 'Ya puedes crear imágenes.',
    startCreating: 'Empezar a crear'
  },
  account: {
    title: 'Mi suscripción',
    summary: 'Resumen de la suscripción',
    codeLabel: 'Código',
    showCode: 'Mostrar',
    hideCode: 'Ocultar',
    plan: 'Plan',
    expiresOn: 'Vence el',
    expiredOn: 'Venció el',
    daysLeft: 'Días restantes',
    statusTitle: {
      expired: 'Tu suscripción venció',
      rejected: 'El pago fue rechazado',
      cancelled: 'La suscripción fue cancelada'
    },
    statusText: {
      expired: 'Renuévala con el mismo código para seguir creando.',
      rejected: 'No pudimos validar tu pago. Obtén un código nuevo o escríbenos a {email}.',
      cancelled: 'Este código ya no se puede usar. Obtén un código nuevo o escríbenos a {email}.'
    },
    newCode: 'Obtener nuevo código',
    contactSupport: 'Contactar a soporte',
    renewTitle: 'Renovar',
    renewText: 'Paga otra vez con el mismo código. Los días se suman a los que te quedan.',
    renew: 'Renovar',
    renewalPending: 'Renovación pendiente de pago',
    forget: 'Olvidar código en este dispositivo',
    forgetTitle: '¿Olvidar el código?',
    forgetText: 'Se borrará de este dispositivo, pero la suscripción sigue existiendo. Guárdalo antes si lo vas a necesitar.',
    forgetConfirm: 'Olvidar código'
  },
  imageGenerator: {
    title: 'Generador de Imágenes IA',
    subtitle: 'Crea imágenes únicas con inteligencia artificial',
    step1: '1. Sube tu imagen de referencia',
    step2: '2. Opciones de Generación',
    promptLabel: 'Prompt (Descripción)',
    promptRequired: '*',
    promptWarning: 'CUALQUIER IDIOMA. LO MEJORAMOS AUTOMÁTICAMENTE.',
    promptPlaceholder: 'Ejemplo: una mujer con cabello largo y rizado, sonriendo, en un jardín con flores...',
    promptTip: '💡 Describe tu imagen en cualquier idioma. Lo mejoraremos automáticamente.',
    charCount: '{count}/{max}',
    negativePromptLabel: 'Negative Prompt (Qué evitar)',
    negativePromptWarning: 'SIN DEJAR ESTE ESPACIO EN BLANCO (SOLO EN INGLÉS)',
    negativePromptPlaceholder: 'Ejemplo: borroso, baja calidad, distorsionado, mal dibujado...',
    negativePromptTip: '💡 Escribe en inglés lo que no quieres ver, separado por comas.',
    generateButton: 'Generar Imagen',
    generating: 'Generando Imagen...',
    progress: {
      m1: 'Despertando el servidor de imágenes. La primera imagen puede tardar de 1 a 3 minutos.',
      m2: 'Leyendo tu descripción…',
      m3: 'Mezclando colores, luces y formas…',
      m4: 'Dando los últimos detalles…',
      m5: 'Sigue en marcha. No cierres esta pestaña.',
      m6: 'Casi listo. Gracias por la paciencia.'
    },
    lastResult: {
      button: 'Ver mi última imagen'
    },
    closeConfirm: {
      title: '¿Cerrar sin descargar?',
      text: 'No guardamos tus imágenes en nuestros servidores. Si cierras sin descargarla, solo podrás volver a verla desde este navegador con "Ver mi última imagen", hasta que generes otra.',
      confirm: 'Cerrar sin descargar',
      cancel: 'Seguir viéndola'
    },
    retry: 'Reintentar',
    needsActive: 'Necesitas una suscripción activa para generar.',
    helpButton: 'AYUDA',
    helpModalTitle: 'Cómo usar el Generador',
    helpStep1: '1. Suscríbete desde Mi plan: elige tu plan y recibe tu código DD-XXXX-XXXX.',
    helpStep2: '2. Paga por PayPal con tu código en la nota. Cuando verifiquemos el pago, tu suscripción queda activa {days} días.',
    helpStep3: '3. Sube una imagen de referencia si quieres guiar a la IA (opcional).',
    helpStep4: '4. Describe lo que deseas en el Prompt (cualquier idioma) y lo que NO quieres ver en el Negative Prompt.',
    helpStep5: '5. Presiona Generar. Tienes {limit} imágenes al día y las que fallan no cuentan.',
    helpStep6: '6. Descarga tu imagen: no la guardamos.',
    quotaNotice: 'Solo cuentan las imágenes que se generan correctamente.',
    uploadClick: 'Haz clic para subir una imagen',
    maxSize: 'PNG, JPG o WEBP (máx. 5 MB)',
    removeImage: 'Quitar imagen',
    referencePreviewAlt: 'Vista previa de la imagen de referencia',
    resultModal: {
      title: '¡Imagen Generada!',
      subtitle: 'Tu creación está lista para descargar',
      promptUsed: 'Prompt usado',
      downloadButton: 'Descargar Imagen',
      warningTitle: '¡No olvides descargar tu imagen!',
      warningText: 'La imagen solo estará disponible en esta ventana. Descárgala ahora para conservarla.'
    },
    helpModalClose: '¡Entendido!',
    errors: {
      dailyLimit: 'Alcanzaste tus {limit} imágenes de hoy; se reinicia a las {time}.',
      dailyLimitNoCount: 'Alcanzaste el límite de imágenes de hoy; se reinicia a las {time}.',
      deviceLimit: 'Este código ya se usa en {max} dispositivos, el máximo permitido. Si necesitas liberar alguno, escríbenos a {email}.'
    }
  },
  errors: {
    GENERIC: 'Algo salió mal. Inténtalo de nuevo en un momento. Si sigue pasando, escríbenos a {email}.',
    VALIDATION_ERROR: 'Algunos datos no son válidos. Revísalos e inténtalo de nuevo.',
    CONTENT_NOT_ALLOWED: 'Ese contenido no está permitido: DreamDuel es apto para todo público. No se descontó nada de tu cupo.',
    INVALID_CODE: 'El código debe tener el formato DD-XXXX-XXXX.',
    SUBSCRIPTION_NOT_FOUND: 'No encontramos ninguna suscripción con ese código.',
    PAYMENT_PENDING: 'Tu pago todavía está en verificación. Te avisaremos cuando se active.',
    SUBSCRIPTION_EXPIRED: 'Tu suscripción venció. Renuévala para seguir creando.',
    SUBSCRIPTION_INVALID: 'Esta suscripción ya no es válida. Obtén un código nuevo o escríbenos a {email}.',
    DEVICE_LIMIT: 'Este código ya se usa en el máximo de dispositivos permitidos. Escríbenos a {email} si necesitas liberar alguno.',
    PAYMENTS_NOT_CONFIGURED: 'Los pagos no están disponibles en este momento. Inténtalo más tarde o escríbenos a {email}.',
    DAILY_LIMIT_REACHED: 'Alcanzaste el límite de imágenes de hoy. Vuelve mañana.',
    TOO_MANY_CONCURRENT: 'Ya tienes una generación en curso. Espera a que termine antes de empezar otra.',
    GENERATION_FAILED: 'No se pudo generar la imagen. No se descontó de tu cupo.',
    SERVICE_NOT_CONFIGURED: 'El generador no está disponible en este momento. Inténtalo más tarde.',
    REFERENCE_IMAGE_NOT_FOUND: 'La imagen de referencia caducó. Súbela de nuevo.',
    INVALID_UPLOAD_ID: 'La imagen de referencia no es válida. Súbela de nuevo.',
    FILE_TOO_LARGE: 'La imagen es demasiado grande. Tamaño máximo: 5 MB.',
    UNSUPPORTED_IMAGE: 'Solo se aceptan imágenes JPEG, PNG o WEBP.',
    IMAGE_TOO_LARGE: 'La imagen tiene demasiados píxeles. Prueba con una más pequeña.',
    EMPTY_FILE: 'El archivo está vacío.',
    REQUEST_TOO_LARGE: 'La petición es demasiado grande.',
    RATE_LIMITED: 'Demasiados intentos seguidos. Espera un momento y vuelve a probar.',
    INTERNAL_ERROR: 'Hubo un error en el servidor. Inténtalo de nuevo en un momento. Si sigue pasando, escríbenos a {email}.',
    UNAUTHORIZED: 'Token de administración inválido o caducado.',
    ADMIN_DISABLED: 'El panel de administración no está configurado en el servidor.',
    PAYMENT_NOT_FOUND: 'Ese pago no existe.',
    PAYMENT_NOT_PENDING: 'Ese pago ya no está pendiente.',
    TXN_ALREADY_USED: 'Ese ID de transacción de PayPal ya se usó.',
    AMOUNT_MISMATCH: 'El monto recibido es menor que el precio del plan. Cambia el plan o rechaza el pago.',
    SUBSCRIPTION_INVALID_STATE: 'No se puede hacer eso con una suscripción en este estado.',
    NETWORK_ERROR: 'No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.',
    TIMEOUT: 'El servidor tardó demasiado en responder. Inténtalo de nuevo.',
    ABORTED: 'La petición se canceló.',
    INVALID_RESPONSE: 'El servidor envió una respuesta inesperada. Inténtalo de nuevo.'
  },
  admin: {
    title: 'Administración',
    logout: 'Salir',
    refresh: 'Actualizar',
    loadMore: 'Cargar más',
    noteLabel: 'Nota (opcional)',
    daysLabel: 'Días (1 a 365)',
    daysInvalid: 'Escribe un número entero entre 1 y 365.',
    login: {
      title: 'Panel de administración',
      text: 'Pega el ADMIN_TOKEN. Se guarda solo en esta pestaña y se borra al cerrarla.',
      tokenLabel: 'Token de administración',
      submit: 'Entrar',
      required: 'Pega el token para entrar.'
    },
    tabs: {
      payments: 'Pagos',
      subscriptions: 'Suscripciones',
      manual: 'Crear manual',
      stats: 'Estadísticas'
    },
    payments: {
      count: 'Pagos pendientes: {n}',
      empty: 'No hay pagos pendientes.'
    },
    kind: {
      new: 'Nueva',
      renewal: 'Renovación'
    },
    age: {
      minutes: 'hace {m} min',
      hours: 'hace {h} h {m} min',
      days: 'hace {d} d {h} h'
    },
    cols: {
      code: 'Código',
      plan: 'Plan',
      kind: 'Tipo',
      amount: 'Monto esperado',
      age: 'Antigüedad',
      contact: 'Contacto',
      actions: 'Acciones'
    },
    approve: {
      action: 'Aprobar',
      title: 'Aprobar pago',
      expected: 'esperado {amount}',
      txnLabel: 'ID de transacción de PayPal',
      txnRequired: 'El ID de transacción es obligatorio.',
      txnInvalid: 'Debe tener entre 6 y 64 letras, números o guiones.',
      amountLabel: 'Monto recibido (USD)',
      amountRequired: 'El monto recibido es obligatorio.',
      amountInvalid: 'Escribe un monto mayor que 0, con hasta 2 decimales.',
      planLabel: 'Plan',
      planHint: 'Cámbialo si el pago no corresponde al plan elegido (p. ej. PE pagado desde fuera de Perú).',
      submit: 'Aprobar y activar',
      done: 'Pago de {code} aprobado.'
    },
    reject: {
      action: 'Rechazar',
      title: '¿Rechazar el pago?',
      text: 'El pago de {code} quedará rechazado. Si era una suscripción nueva, el código dejará de servir.',
      done: 'Pago de {code} rechazado.'
    },
    subs: {
      searchLabel: 'Buscar por código o contacto',
      statusLabel: 'Estado',
      allStatuses: 'Todos los estados',
      search: 'Buscar',
      count: 'Resultados: {n}',
      until: 'hasta el {date}',
      extend: 'Extender',
      resetDevices: 'Reiniciar dispositivos',
      cancel: 'Cancelar suscripción',
      extended: '{code} extendida {days} días.',
      cancelled: '{code} cancelada.',
      reset: '{code}: {n} dispositivos liberados.',
      confirm: {
        extend: { title: 'Extender suscripción', text: '¿Cuántos días quieres sumar a {code}?', action: 'Extender' },
        cancel: { title: '¿Cancelar la suscripción?', text: '{code} dejará de funcionar y se rechazará su pago pendiente.', action: 'Cancelar suscripción' },
        reset: { title: '¿Reiniciar dispositivos?', text: 'Se liberarán todos los dispositivos de {code}.', action: 'Reiniciar' }
      }
    },
    manual: {
      text: 'Crea una suscripción ya activa, de cortesía o como compensación.',
      contactLabel: 'Contacto (opcional)',
      submit: 'Crear suscripción',
      created: 'Código creado'
    },
    stats: {
      active: 'Activas · {plan}',
      revenueMonth: 'Ingresos del mes (USD)',
      imagesToday: 'Imágenes de hoy',
      pending: 'Pagos pendientes',
      expiring: 'Vencen en 3 días',
      expiringList: 'Vencen pronto',
      byDay: 'Ingresos e imágenes por día',
      day: 'Día',
      revenue: 'Ingresos (USD)',
      images: 'Imágenes'
    }
  },
  settings: {
    title: 'Configuración',
    preferences: {
      title: 'Preferencias',
      language: 'Idioma',
      languageDesc: 'Selecciona tu idioma preferido',
      languageChanged: 'Idioma cambiado a Español'
    },
    legal: {
      title: 'Legal y Soporte',
      terms: 'Términos y Condiciones',
      privacy: 'Política de Privacidad',
      about: 'Sobre DreamDuel'
    },
    subscription: {
      title: 'Suscripción',
      manage: 'Mi suscripción',
      subscribe: 'Suscribirme',
      forgotten: 'Código olvidado en este dispositivo'
    }
  },
  legal: {
    lastUpdated: 'Última actualización',
    contact: 'Contacto',
    language: 'Idioma',
    // TODO(legal): todo este bloque es un borrador redactado a partir de cómo funciona la app.
    // Debe revisarlo un abogado antes de publicarse. Los puntos más delicados llevan su propio TODO.
    terms: {
      title: 'Términos de servicio',
      section1: {
        title: 'Aceptación',
        content: 'Al usar DreamDuel aceptas estos términos. Si no estás de acuerdo con alguno, no uses el servicio. DreamDuel no tiene cuentas ni contraseñas: tu suscripción se identifica solo con un código.'
      },
      section2: {
        title: 'El servicio',
        content: 'DreamDuel genera imágenes con inteligencia artificial a partir de una descripción y, si quieres, de una imagen de referencia. Las imágenes se entregan directamente a tu navegador para que las descargues; no las guardamos en nuestros servidores. Podemos cambiar, pausar o discontinuar funciones del servicio.'
      },
      section3: {
        title: 'Suscripción mensual y pago',
        // TODO(legal): confirmar que los 30 días y el plazo de 48 horas coinciden con la configuración del backend.
        content: 'El acceso es por suscripción mensual. Pagas por PayPal el monto del plan que elijas, que se muestra en la página de suscripción antes de pagar. Cada pago lo valida a mano nuestro equipo: la suscripción se activa cuando lo validamos y dura 30 días desde ese momento. No hay renovación automática ni cobros recurrentes: para seguir usando DreamDuel, renuevas pagando de nuevo desde “Mi plan”. Si un pago no se recibe o no se puede validar en 48 horas, la solicitud caduca.'
      },
      section4: {
        title: 'Límite de uso',
        content: 'Cada suscripción incluye hasta 20 imágenes al día. Las generaciones que fallan no cuentan para el límite. El contador se reinicia a medianoche, hora de Lima (UTC-5). Una suscripción puede usarse en hasta 3 dispositivos activos a la vez.'
      },
      section5: {
        title: 'Tu código',
        // TODO(legal): revisar la responsabilidad por códigos compartidos o filtrados.
        content: 'Tu código es la única llave de tu suscripción. Guárdalo en privado: cualquiera que lo tenga puede usar tu cupo diario. Si lo pierdes, escríbenos a {support} con el ID de transacción de PayPal y te ayudaremos a recuperarlo.'
      },
      section6: {
        title: 'Contenido apto para todo público',
        // TODO(legal): revisar la cancelación sin reembolso por incumplimiento.
        content: 'DreamDuel es apto para todo público. No está permitido generar ni intentar generar desnudos o contenido sexual, violencia gráfica, contenido que involucre a menores de forma inapropiada, discursos de odio, acoso, contenido ilegal ni imágenes que suplanten a personas reales o infrinjan derechos de terceros. Filtros automáticos pueden bloquear descripciones o imágenes. Podemos cancelar las suscripciones que incumplan esta política.'
      },
      section7: {
        title: 'Imágenes generadas',
        // TODO(legal): la titularidad de imágenes generadas con IA varía según el país; revisar la redacción.
        content: 'Puedes usar las imágenes que generes, también con fines comerciales, en la medida que lo permita la ley aplicable. Eres responsable de su uso y de no infringir derechos de terceros. La imagen de referencia que subas debe ser tuya o tener permiso para usarla.'
      },
      section8: {
        title: 'Reembolsos',
        // TODO(legal): definir la política de reembolsos y su encaje con el Código de Protección y Defensa del Consumidor (Perú) y otras leyes aplicables.
        content: 'Si tu pago no se puede validar (por ejemplo, porque el monto no coincide con el plan), te lo devolvemos por PayPal. Una vez activada la suscripción, si el servicio no funcionó por causas atribuibles a nosotros, puedes pedir un reembolso proporcional escribiendo a {support} dentro de los 7 días siguientes, con tu código y el ID de transacción de PayPal. Revisamos cada caso.'
      },
      section9: {
        title: 'Soporte',
        content: 'Para cualquier consulta sobre pagos, tu código o el servicio, escríbenos a {support}. Respondemos en el horario de atención indicado en la página de suscripción.'
      },
      section10: {
        title: 'Disponibilidad y responsabilidad',
        // TODO(legal): revisar la limitación de responsabilidad.
        content: 'El servicio se ofrece “tal cual”. Puede haber interrupciones, y la primera imagen después de un rato sin uso puede tardar de 1 a 3 minutos. Los resultados de la inteligencia artificial pueden no coincidir exactamente con tu descripción. En la medida que lo permita la ley, no respondemos por daños indirectos derivados del uso del servicio.'
      },
      section11: {
        title: 'Cambios y ley aplicable',
        // TODO(legal): completar la ley aplicable y la jurisdicción.
        content: 'Podemos actualizar estos términos; la fecha de la última actualización aparece arriba. Si los cambios son importantes, lo avisaremos en la app. Estos términos se rigen por las leyes de la República del Perú.'
      }
    },
    privacy: {
      title: 'Política de privacidad',
      section1: {
        title: 'Responsable',
        // TODO(legal): completar el nombre o razón social, documento de identidad o RUC y domicilio del responsable del tratamiento.
        content: 'DreamDuel es responsable de los datos descritos en esta política. Para cualquier consulta de privacidad escríbenos a {support}.'
      },
      section2: {
        title: 'Qué datos guardamos',
        content: 'No hay cuentas ni contraseñas. Guardamos solo: tu código de suscripción, su plan, estado y fechas; el email de contacto, si decides darlo; el número de imágenes que generas cada día; de cada pago, el ID de transacción de PayPal, el monto recibido y las fechas; y un identificador de dispositivo, que es un número aleatorio creado por tu navegador, con la fecha de último uso, para aplicar el límite de dispositivos. No recibimos datos de tu tarjeta: el pago lo procesa PayPal, que nos muestra el nombre y el email de quien paga como parte de la transacción.'
      },
      section3: {
        title: 'Imágenes y descripciones',
        // TODO(legal): confirmar con el proveedor de generación si conserva registros de las descripciones o imágenes.
        content: 'La imagen de referencia que subes se guarda de forma temporal solo para generar tu imagen y se borra al usarla o, como mucho, una hora después. Las imágenes generadas no se guardan en nuestros servidores: se envían a tu navegador. Tu descripción y tu imagen de referencia se envían a nuestro proveedor de generación solo para crear la imagen.'
      },
      section4: {
        title: 'Datos en tu dispositivo',
        content: 'Tu navegador guarda tu código, tu idioma y el identificador de dispositivo, para que no tengas que escribirlos cada vez. También guarda tu última imagen generada, para que puedas volver a verla con “Ver mi última imagen”; esa copia no sale de tu dispositivo. Puedes borrar el código desde Configuración con “Olvidar código” y todo lo demás borrando los datos del sitio en tu navegador.'
      },
      section5: {
        title: 'Para qué los usamos',
        content: 'Para prestar el servicio: validar tus pagos, activar y renovar tu suscripción, aplicar el límite diario y de dispositivos, responder a tus consultas de soporte y prevenir fraudes y abusos. No vendemos tus datos ni los usamos para publicidad.'
      },
      section6: {
        title: 'Con quién los compartimos',
        // TODO(legal): revisar la lista de proveedores y las transferencias internacionales de datos.
        content: 'Solo con los proveedores que necesitamos para funcionar: el alojamiento de la web y de la API, el proveedor de servidores de generación de imágenes, PayPal para los pagos y Microsoft Clarity para entender cómo se usa la web (páginas visitadas, clics, tipo de navegador y dirección IP). Algunos de estos proveedores están fuera de tu país. También podemos compartir datos si la ley nos obliga.'
      },
      section7: {
        title: 'Analítica (Microsoft Clarity)',
        // TODO(legal): confirmar si hace falta un aviso o consentimiento de cookies de analítica antes de cargar Clarity.
        content: 'Usamos Microsoft Clarity para entender cómo se usa la web y mejorarla. Clarity recoge las páginas que visitas, los clics, el desplazamiento y los movimientos del ratón, el tipo de dispositivo y navegador, y una ubicación aproximada a partir de tu dirección IP, y con eso genera mapas de calor y grabaciones anónimas de la sesión. Todos los campos de texto (tu descripción, tu código de suscripción y tu email) se enmascaran y no se envían, igual que tu código, tus descripciones y tus imágenes cuando aparecen en pantalla. Clarity no se carga en el panel de administración. Usa cookies propias de Microsoft; los datos los trata Microsoft según su declaración de privacidad.'
      },
      section8: {
        title: 'Cuánto tiempo los guardamos',
        // TODO(legal): definir los plazos de conservación de suscripciones, pagos y datos de uso.
        content: 'La imagen de referencia, como mucho una hora. Los datos de la suscripción y del uso diario, mientras la suscripción exista y durante un tiempo razonable después para atender reclamos. Los datos de los pagos, el tiempo que exijan las obligaciones contables y tributarias.'
      },
      section9: {
        title: 'Tus derechos',
        // TODO(legal): revisar el procedimiento conforme a la Ley N.º 29733 de Protección de Datos Personales (Perú) y otras leyes aplicables.
        content: 'Puedes pedir acceder a tus datos, corregirlos, eliminarlos u oponerte a su uso escribiendo a {support} con tu código de suscripción. Si borras tus datos, la suscripción deja de funcionar.'
      },
      section10: {
        title: 'Menores de edad',
        // TODO(legal): definir la edad mínima y el consentimiento de padres o tutores.
        content: 'El contenido es apto para todo público, pero el pago debe hacerlo una persona mayor de edad o con permiso de sus padres o tutores.'
      },
      section11: {
        title: 'Cambios',
        content: 'Podemos actualizar esta política; la fecha de la última actualización aparece arriba. Si los cambios son importantes, lo avisaremos en la app.'
      }
    }
  }
};
