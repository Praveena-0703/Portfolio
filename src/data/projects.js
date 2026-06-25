export const projects = [
  {
    id: 'health-robot',
    title: 'Healthcare Robot Monitoring System',
    subtitle: 'ESP32 platform with registration & real-time analytics',
    description:
      'Developed an ESP32-powered healthcare assistance platform featuring patient registration, secure authentication, real-time patient monitoring dashboard, emergency doctor-calling functionality and exercise management modules. Designed an interactive web interface to improve accessibility and streamline patient data management.',
    tags: ['ESP32', 'Arduino', 'Wi-Fi Connect', 'Cloud Database', 'Responsive Dashboard', 'Embedded C'],
    image: '/assets/health.png',
    featured: true,
    category: 'iot',
    details: {
      workflow: [
        { step: 'Patient Registration', desc: 'Patients sign up and create their profiles securely.' },
        { step: 'Secure Authentication', desc: 'Protected login gateways for both patients and healthcare staff.' },
        { step: 'Real-time Telemetry', desc: 'ESP32 gathers vitals (Heart Rate, SpO2, Temperature) and pushes to database.' },
        { step: 'Abnormal Alerts', desc: 'Instant triggers notify clinicians of abnormal vital readings.' },
        { step: 'One-Click Call', desc: 'Immediate direct emergency link to the on-call doctor.' },
        { step: 'Exercise Planner', desc: 'Tailored health routines and interactive recovery tracking.' }
      ],
      benefits: [
        'Improved Patient Monitoring',
        'Faster Emergency Response Times',
        'Streamlined Health Data Management',
        'Enhanced Care Coordination'
      ],
      hardware: ['ESP32 Microcontroller', 'Pulse Oximeter & Heart Rate Sensor', 'Temperature Sensor', 'Wi-Fi Module', 'Buzzer Indicator']
    }
  },
  {
    id: 'neurofit',
    title: 'NeuroFit',
    subtitle: 'Proactive IoT socket monitoring for diabetic amputees',
    description:
      'An IoT-enabled prosthetic monitoring system that continuously tracks temperature, pressure, and motion from the prosthetic socket of diabetic amputees. Detects early signs of complications and supports data-driven care through a real-time dashboard and mobile application.',
    tags: ['Python', 'MQTT Broker', 'Flask API', 'MongoDB', 'ESP32', 'IoT Sensors', 'AI Analytics'],
    image: '/assets/neurofit.png',
    featured: true,
    category: 'iot',
    details: {
      workflow: [
        { step: 'Sensor Collection', desc: 'Prosthetic socket sensors collect continuous micro-movement and pressure data.' },
        { step: 'Edge Processing', desc: 'ESP32 processes raw sensor feeds to filter noise and spikes.' },
        { step: 'MQTT Brokerage', desc: 'Data is published securely over MQTT protocol to a message broker.' },
        { step: 'Backend Analytics', desc: 'Cloud backend applies AI models to predict pressure sores or friction anomalies.' },
        { step: 'Clinical Dashboard', desc: 'Physicians receive real-time warnings and phantom limb pain trends.' }
      ],
      benefits: [
        'Proactive Complication Detection',
        'Accurate Weight-bearing Analysis',
        'Enhanced Patient Self-Management',
        'Data-Driven Fit Adjustments'
      ],
      hardware: ['ESP32 Development Board', 'Thin-Film Force Sensors', 'Thermistor Array', 'IMU Motion Sensor']
    }
  },
  {
    id: 'ihms',
    title: 'Intelligent Health Monitoring System',
    subtitle: 'BMI assessment and lifestyle recommendation system',
    description:
      'Designed and implemented an ESP32-powered health assessment system for automated BMI evaluation and lifestyle monitoring. Utilizes sensor integration, real-time data processing, and interactive feedback mechanisms to deliver accessible and user-friendly health insights.',
    tags: ['Arduino IDE', 'Ultrasonic Sensor', 'Load Cell', '16x2 LCD', 'Embedded C', 'Calibration'],
    image: '/assets/ihms.png',
    featured: true,
    category: 'embedded',
    details: {
      workflow: [
        { step: 'Weight Measurement', desc: 'User steps onto the calibrated load cell platform.' },
        { step: 'Height Detection', desc: 'Ultrasonic sensor calculates user height from above.' },
        { step: 'Data Processing', desc: 'Microcontroller computes BMI and categorizes risk index.' },
        { step: 'Result Display', desc: 'Outputs BMI value, risk category, and guidelines on 16x2 LCD screen.' },
        { step: 'Lifestyle Advice', desc: 'Gives targeted guidelines for diet, exercise, and hydration.' }
      ],
      benefits: [
        'Automated BMI Computation',
        'Contactless Height Sensing',
        'Immediate Health Risk Classification',
        'Localized Display Output'
      ],
      hardware: ['Arduino / ESP32 Board', 'HX711 Load Cell Amplifier', '50kg Load Sensors', 'HC-SR04 Ultrasonic Sensor', '16x2 Liquid Crystal Display', 'Keypad & LEDs']
    }
  },
  {
    id: 'cat-cafe',
    title: "MewMew's Cozy Café",
    subtitle: 'Simulation management game in Scratch',
    description:
      'A heartwarming café adventure built in Scratch featuring interactive customer-service mechanics, resource management, and event-driven gameplay. Focused on creating engaging user experiences through logic-driven character interactions, order fulfillment, and game state management.',
    tags: ['Scratch', 'Game Logic', 'Event-Driven Code', 'UI Design', 'Resource Management'],
    image: '/assets/cat-cafe.png',
    featured: false,
    category: 'game',
    details: {
      workflow: [
        { step: 'Spawn Customer Cats', desc: 'Randomly generates cute cat customers with unique order states.' },
        { step: 'Take Orders', desc: 'Interact with customers to check if they want Pawcakes, Salmon, or Milk.' },
        { step: 'Assemble Dishes', desc: 'Select ingredients from the inventory to match order specifications.' },
        { step: 'Earn Hearts', desc: 'Serving correctly increases hearts and unlocks new recipe specials.' }
      ],
      benefits: [
        'Logic & Variable Management',
        'Complex Event Dispatching',
        'Engaging Aesthetic Design',
        'State-based Animation Loops'
      ],
      hardware: ['Software Only (Scratch Engine)']
    }
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe Web App',
    subtitle: 'Interactive retro frontend game',
    description:
      'Developed an interactive Tic-Tac-Toe web application using HTML, CSS, and JavaScript. Implemented game logic, win-condition validation, score tracking, and responsive user interactions to enhance gameplay experience.',
    tags: ['HTML5', 'CSS3 Variables', 'Vanilla JavaScript', 'Event Delegation', 'Responsive Layout'],
    image: '/assets/tic-tac-toe-app.png', // Custom representation in frontend
    featured: false,
    category: 'web',
    details: {
      workflow: [
        { step: 'Interactive Board', desc: 'Clean, responsive grid rendering with hover preview indicators.' },
        { step: 'Win-Condition Check', desc: 'Calculates active rows, columns, and diagonals on every turn.' },
        { step: 'Score Tracking', desc: 'Persists match wins and losses during active browser sessions.' },
        { step: 'Turn Management', desc: 'Alternates active turns between Player X and Player O with audio-visual cues.' }
      ],
      benefits: [
        'Zero Dependencies',
        'Accessible DOM Structure',
        'Lightweight Asset Loading',
        'Smooth Transitions'
      ],
      hardware: ['Software Only (Browser JS Engine)']
    }
  }
]
