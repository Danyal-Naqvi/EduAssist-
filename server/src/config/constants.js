module.exports = {
  USER_ROLES: {
    STUDENT: 'student',
    TUTOR: 'tutor',
    ADMIN: 'admin'
  },
  
  SESSION_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
    DISPUTED: 'disputed'
  },

  SESSION_TYPES: {
    QUICK_QUESTION: 'quick_question',
    FULL_SESSION: 'full_session',
    GROUP_REVISION: 'group_revision'
  },

  SESSION_MODES: {
    ONLINE: 'online',
    PHYSICAL: 'physical'
  },
  
  PAYMENT_STATUS: {
    PENDING: 'pending',
    HELD_IN_ESCROW: 'held_in_escrow',
    RELEASED_TO_TUTOR: 'released_to_tutor',
    REFUNDED: 'refunded',
    FAILED: 'failed'
  },

  PAYMENT_METHODS: {
    MPESA: 'mpesa',
    AIRTEL_MONEY: 'airtel_money',
    TIGO_PESA: 'tigo_pesa',
    CARD: 'card'
  },
  
  AVAILABILITY_STATUS: {
    AVAILABLE: 'available',
    BOOKED: 'booked',
    UNAVAILABLE: 'unavailable'
  },

  TUTOR_BADGES: {
    GOLD_TUTOR: 'gold_tutor',
    SILVER_TUTOR: 'silver_tutor',
    BRONZE_TUTOR: 'bronze_tutor',
    TOP_RATED: 'top_rated',
    MOST_RECOMMENDED: 'most_recommended',
    SUBJECT_EXPERT: 'subject_expert',
    TOP_EARNER: 'top_earner'
  },

  COMPETITION_CATEGORIES: {
    TOP_TUTOR: 'top_tutor',
    MOST_RECOMMENDED: 'most_recommended',
    SUBJECT_EXPERT: 'subject_expert',
    TOP_EARNER: 'top_earner'
  },

  NOTIFICATION_TYPES: {
    SESSION_REQUEST: 'session_request',
    SESSION_CONFIRMED: 'session_confirmed',
    SESSION_CANCELLED: 'session_cancelled',
    SESSION_COMPLETED: 'session_completed',
    PAYMENT_RECEIVED: 'payment_received',
    NEW_RATING: 'new_rating',
    NEW_RECOMMENDATION: 'new_recommendation',
    COMPETITION_WON: 'competition_won'
  },

  PLATFORM_COMMISSION: 15.00, // 15% commission

  SESSION_DURATIONS: {
    QUICK_QUESTION: 30, // 30 minutes
    FULL_SESSION: 120,  // 2 hours
    GROUP_REVISION: 180 // 3 hours
  },

  TANZANIAN_UNIVERSITIES: [
    'University of Dar es Salaam (UDSM)',
    'Sokoine University of Agriculture (SUA)',
    'Muhimbili University of Health and Allied Sciences (MUHAS)',
    'Ardhi University (ARU)',
    'Mzumbe University',
    'State University of Zanzibar (SUZA)',
    'Mbeya University of Science and Technology (MUST)',
    'Nelson Mandela African Institution of Science and Technology',
    'Moshi Co-operative University (MoCU)',
    'Sebastian Kolowa Memorial University (SEKOMU)'
  ]
};
