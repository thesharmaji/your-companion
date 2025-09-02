// Kavvs - Enhanced Period Education & Wellness App
// Created by Kavya Sharma - Full Stack Developer & Data Analyst
// Mission: Making period conversations normal and accessible in India

// Global app instance
let app = null;

// Comprehensive educational content database
const educationContent = {
  'periods-normal': {
    title: 'Periods are totally normal!',
    icon: '🌸',
    content: `About half the world's population menstruates - you're part of an amazing sisterhood! Every month, billions of people around the world experience periods. It's as natural as breathing, eating, or sleeping. In India alone, over 300 million people menstruate. You're never alone in this experience!`,
    facts: [
      'Over 1.9 billion people menstruate worldwide',
      'Periods have been happening for thousands of years - it\'s human history!',
      'Every culture has different traditions, but the biology is the same everywhere'
    ]
  },
  'body-incredible': {
    title: 'Your body is incredible!',
    icon: '✨',
    content: `Every month, your uterus creates a cozy, nutrient-rich lining called the endometrium. This lining is like a soft bed prepared for a potential baby. When pregnancy doesn't occur, your wise body sheds this lining to start fresh next month. It's like spring cleaning - getting rid of the old to make way for the new!`,
    facts: [
      'Your uterus is only about the size of a pear, but incredibly strong',
      'The endometrial lining can grow up to 7mm thick each month',
      'Your body coordinating this process shows how amazingly intelligent it is'
    ]
  },
  'periods-unique': {
    title: 'Every period is unique!',
    icon: '🌈',
    content: `Just like fingerprints, no two periods are exactly alike! Some people have 3-day periods, others have 7-day periods. Some flow heavily on day 1, others on day 3. Light flow, heavy flow, medium flow - all are normal. Your period is as unique as you are, and that's something to celebrate!`,
    facts: [
      'Normal periods can last anywhere from 2-8 days',
      'Flow can be light (less than 5ml/day) to heavy (80ml+ total)',
      'It\'s normal for your period to change throughout your life'
    ]
  },
  'first-period': {
    title: 'First Period Guide',
    icon: '🌱',
    content: `Getting your first period (called menarche) is a special milestone! It usually happens between ages 10-15, with most girls getting it around 12-13. Your first periods might be irregular - sometimes early, sometimes late, sometimes skipped entirely. This is completely normal! Your body is learning, and it takes 1-2 years to establish a regular pattern.`,
    facts: [
      'The average age for first period in India is 12.5 years',
      'It\'s normal for periods to be irregular for the first 1-2 years',
      'Your first period might be just light spotting - that counts too!'
    ]
  },
  'period-colors': {
    title: 'Period Colors Explained',
    icon: '🎨',
    content: `Period blood isn't always bright red - and that's totally normal! Bright red means fresh blood. Dark red or brown means older blood that took longer to leave your body. Pink usually means light flow mixed with vaginal discharge. Orange can happen when blood mixes with cervical fluid. Only gray or green colors need medical attention.`,
    facts: [
      'Brown period blood is just old blood - completely normal',
      'Colors can change throughout your period as flow changes',
      'Most color variations are normal and nothing to worry about'
    ]
  },
  'foods-help': {
    title: 'Foods that help periods',
    icon: '🍫',
    content: `Yes, chocolate really can help! Dark chocolate (70%+ cocoa) contains magnesium which helps relax muscles and reduce cramps. Bananas have potassium that reduces bloating. Leafy greens like spinach provide iron to replace what you lose. Ginger can reduce nausea and inflammation. Turmeric is a natural anti-inflammatory. Your cravings often guide you to what your body needs!`,
    facts: [
      'Dark chocolate can reduce cramp pain by up to 40%',
      'You only lose about 30-40ml of actual blood during your entire period',
      'Iron-rich foods prevent period fatigue and weakness'
    ]
  },
  'foods-avoid': {
    title: 'Foods to limit during periods',
    icon: '🚫',
    content: `You don't need to completely avoid any foods, but some might make symptoms worse for some people. Too much salt can increase bloating and water retention. Excessive caffeine can worsen anxiety and disrupt sleep. Very spicy foods might increase inflammation for some. Processed foods high in sugar can cause energy crashes. Listen to your body - everyone is different!`,
    facts: [
      'Reducing salt by just 1000mg can decrease bloating significantly',
      'Caffeine affects everyone differently - some feel fine, others don\'t',
      'Your cravings are often your body asking for specific nutrients'
    ]
  },
  'hydration': {
    title: 'Stay hydrated!',
    icon: '💧',
    content: `Water is your best friend during periods! Staying hydrated helps reduce bloating (counterintuitive but true!), prevents headaches, and keeps your energy up. Herbal teas are wonderful too - chamomile for calming, ginger for nausea, peppermint for digestion. Warm drinks can also help relax uterine muscles and reduce cramps.`,
    facts: [
      'Dehydration can make period headaches 40% worse',
      'Warm liquids help relax muscles and reduce cramping',
      'Proper hydration actually reduces water retention and bloating'
    ]
  },
  'exercise-myth': {
    title: 'Exercise Myth Busted',
    icon: '💪',
    content: `MYTH: "You can't exercise during your period." TRUTH: Gentle exercise can actually help with cramps and mood! Movement increases blood flow, releases natural pain-killing endorphins, and can improve your energy. Listen to your body - some days you might want gentle yoga, other days a walk, and some days rest. All choices are valid!`,
    facts: [
      'Exercise releases endorphins - natural mood boosters and pain relievers',
      'Just 10 minutes of walking can improve period mood',
      'Gentle stretching increases blood flow and reduces muscle tension'
    ]
  },
  'shame-myth': {
    title: 'Shame Myth Busted',
    icon: '✨',
    content: `MYTH: "Periods are dirty or shameful." TRUTH: Periods are a sign of health and fertility! Menstrual blood is actually cleaner than saliva - it contains the same blood that flows through your body, plus some tissue from the uterine lining. There is absolutely nothing dirty or shameful about a natural, healthy body function.`,
    facts: [
      'Menstrual blood contains the same components as regular blood',
      'The vagina is actually self-cleaning and maintains its own healthy pH',
      'Cultures that celebrate periods have better menstrual health outcomes'
    ]
  },
  'temple-myth': {
    title: 'Temple Myth Busted',
    icon: '🏛️',
    content: `MYTH: "Menstruating people can't enter temples." TRUTH: This is a cultural taboo with no scientific or genuine religious basis. Many modern religious scholars argue that spirituality and devotion aren't affected by biological processes. Your connection to the divine isn't diminished by your period - you're the same worthy person whether you're menstruating or not.`,
    facts: [
      'Many ancient cultures actually revered menstruating people as powerful',
      'No major religious text actually forbids menstruating people from prayer',
      'Progressive temples and religious leaders are challenging these outdated practices'
    ]
  },
  'pad-safety': {
    title: 'Pad Usage & Safety',
    icon: '🩹',
    content: `Change your pad every 3-4 hours, regardless of how heavy your flow is, to prevent bacterial growth and odor. Choose the right absorbency for your flow - using a super-absorbent pad on a light day can cause irritation. Always wash your hands before and after changing. Dispose of used pads wrapped in paper (never flush!). Cotton-top pads are gentler on sensitive skin.`,
    facts: [
      'Bacteria can start growing after 4 hours, even on light-flow days',
      'Using the wrong absorbency pad can cause rashes or irritation',
      'Proper hand hygiene prevents 80% of period-related infections'
    ]
  },
  'menstrual-cups': {
    title: 'Menstrual Cups Guide',
    icon: '🏆',
    content: `Menstrual cups are bell-shaped cups made of medical-grade silicone that collect (don't absorb) menstrual fluid. They can be worn for up to 12 hours and last 5-10 years with proper care. Choose size based on age and whether you've given birth vaginally, not on flow amount. There's a learning curve, but 95% of cup users say they'd recommend them!`,
    facts: [
      'One menstrual cup can replace over 2,000 tampons/pads in its lifetime',
      'Cups can hold more fluid than super tampons',
      'They\'re more eco-friendly and cost-effective long-term'
    ]
  },
  'warning-signs': {
    title: 'When to see a doctor',
    icon: '🏥',
    content: `See a healthcare provider if you experience: periods lasting longer than 7 days consistently, bleeding between periods, soaking through a pad/tampon every hour for several hours, clots larger than a coin, severe pain that prevents daily activities, sudden changes in your normal pattern, or signs of infection like fever, foul smell, or unusual discharge.`,
    facts: [
      'Pain that requires multiple strong painkillers daily isn\'t normal',
      'Sudden pattern changes could indicate hormonal shifts needing attention',
      'Early intervention for period problems prevents long-term complications'
    ]
  }
};

// Global functions for HTML onclick handlers
window.requestNotifications = function() {
    if (app && app.requestNotifications) {
        app.requestNotifications();
    }
};

window.enableNotifications = function() {
    if (app && app.enableNotifications) {
        app.enableNotifications();
    }
};

window.skipNotifications = function() {
    if (app && app.skipNotifications) {
        app.skipNotifications();
    }
};

window.sendMessage = function() {
    if (app && app.sendMessage) {
        app.sendMessage();
    }
};

window.sendQuickReply = function(type) {
    if (app && app.sendQuickReply) {
        app.sendQuickReply(type);
    }
};

window.startBreathingExercise = function() {
    if (app && app.startBreathingExercise) {
        app.startBreathingExercise();
    }
};

window.startBreathing = function() {
    if (app && app.startBreathing) {
        app.startBreathing();
    }
};

window.stopBreathingExercise = function() {
    if (app && app.stopBreathingExercise) {
        app.stopBreathingExercise();
    }
};

window.showAffirmations = function() {
    if (app && app.showAffirmations) {
        app.showAffirmations();
    }
};

window.showSelfCare = function() {
    if (app && app.showSelfCare) {
        app.showSelfCare();
    }
};

window.showEmergencyHug = function() {
    if (app && app.showEmergencyHug) {
        app.showEmergencyHug();
    }
};

window.showYogaPoses = function() {
    if (app && app.showYogaPoses) {
        app.showYogaPoses();
    }
};

window.showCrisisSupport = function() {
    if (app && app.showCrisisSupport) {
        app.showCrisisSupport();
    }
};

window.unlockTreat = function(treatType) {
    if (app && app.unlockTreat) {
        app.unlockTreat(treatType);
    }
};

window.closeModal = function(modalId) {
    if (app && app.closeModal) {
        app.closeModal(modalId);
    }
};

window.showSettings = function() {
    if (app && app.showSettings) {
        app.showSettings();
    }
};

window.openFactModal = function(factId) {
    if (app && app.openFactModal) {
        app.openFactModal(factId);
    }
};

window.generateCertificate = function() {
    if (app && app.generateCertificate) {
        app.generateCertificate();
    }
};

window.downloadCertificate = function() {
    if (app && app.downloadCertificate) {
        app.downloadCertificate();
    }
};

class KavvsApp {
    constructor() {
        // Enhanced mascot data
        this.mascot = {
            name: "Luna",
            currentExpression: "🌙",
            expressions: {
                happy: "😊",
                caring: "🤗", 
                wise: "✨",
                celebrating: "🥳",
                supportive: "💪",
                loving: "💕",
                sleepy: "😴",
                excited: "🌟",
                gentle: "🌸",
                worried: "🥺"
            },
            moods: ['happy', 'caring', 'loving', 'gentle', 'excited']
        };

        // User data
        this.userData = {
            notifications: {
                enabled: false,
                permission: 'default'
            },
            firstVisit: true,
            totalMessages: 0,
            favoriteTreats: [],
            certificateGenerated: false,
            visitStartTime: Date.now(),
            settings: {
                notificationTimes: {
                    morning: '08:30',
                    midday: '14:00',
                    evening: '19:30'
                },
                soundEnabled: true,
                animationsEnabled: true
            }
        };

        // Enhanced message bank with Indian context
        this.messageBank = {
            welcome: [
                "Hi beautiful soul! I'm Luna, your period companion in Kavvs! I'm here to make periods feel less scary and more normal, especially in our Indian context where we need more open conversations! 🌸💕",
                "Welcome to Kavvs - a safe space where periods are celebrated, not hidden! I'm here to support you with love, wisdom, and help break the taboos we face in India! 🦋",
                "Hey gorgeous! Ready to learn amazing things about your body and feel incredibly supported? In Kavvs, we're making period conversations normal, one chat at a time! ✨"
            ],
            morning: [
                "Good morning, radiant soul! 🌅 Your body is doing incredible things every single day - including today! Remember, periods are natural and beautiful! 💫",
                "Rise and shine, beautiful! 🌸 Today's affirmation: My body is wise, strong, and deserving of gentleness! You're breaking barriers just by being here! ☀️",
                "Morning, sunshine! ✨ In a world that sometimes makes us feel ashamed of our periods, you're choosing to learn and grow. That's revolutionary! 🦋",
                "Hello gorgeous soul! 🌺 Did you know? Your openness about periods helps other women feel less alone. You're creating change! 💕"
            ],
            midday: [
                "Midday check-in from Kavvs! 🌞 How are you feeling, love? Remember, in India we're working together to normalize period conversations! 💧",
                "Afternoon reminder: You're doing amazingly well! 🌟 Every time you learn about periods without shame, you're helping break centuries of taboos! 👑",
                "Hey beautiful! 🌷 Fun fact: Dark chocolate really does help with period pain - and you have full permission to enjoy it guilt-free! 🍫",
                "Midday love note from Kavvs: Your feelings are valid, your body is wise, and you deserve all the comfort and care! 🤗💕"
            ],
            evening: [
                "Evening wind-down time! 🌙 You made it through another day of being amazingly strong! That's something to celebrate! 🎉",
                "Good evening, lovely! 🌅 Time for some self-care - you've earned it just by being the wonderful person you are! 🛁✨",
                "Bedtime reminder from Kavvs: You are enough, exactly as you are! Sweet dreams, period warrior! 😴💕",
                "Evening gratitude: Thank your body for all it does for you every single day! You're incredible! 🙏💫"
            ],
            creator: [
                "By the way, Kavvs was created by Kavya Sharma, a full-stack developer and data analyst who believes technology should help break social taboos and create safe spaces for learning! 💻✨",
                "Did you know? Kavya Sharma built Kavvs because she noticed how much we need period education in India. She's passionate about using technology to create positive social change! 🌟",
                "Fun fact: Kavvs exists because Kavya Sharma, our amazing creator, wanted to address the education gaps around periods in Indian society. She's a full-stack developer with a big heart! 💕"
            ],
            responses: {
                good: [
                    "That's absolutely wonderful to hear! 🌟 Your positive energy is inspiring! Keep riding that beautiful wave! ✨",
                    "I'm so happy you're feeling amazing! 🥳 What's contributing to your sparkly mood today? Your joy is contagious! 💕",
                    "Your positive energy is absolutely radiant! 🌈 Remember this feeling for any tougher days ahead! 🦋"
                ],
                okay: [
                    "Okay is perfectly valid, sweetheart! 💕 You don't have to feel amazing every single day, and that's completely human! 🌸",
                    "Some days are just okay, and that's completely normal and beautiful! 🦋 You're doing great just by being here! ✨",
                    "Being honest about how you feel is so brave! 💪 Is there anything that might help brighten your day a little? 🤗"
                ],
                rough: [
                    "I'm so sorry you're having a tough day, beautiful! 💕 You're not alone in this - I'm here with you, and so are millions of other people who understand! 🤗",
                    "Rough days are part of the human experience, love! 🌙 This feeling will pass, and you're stronger than you know! 💪",
                    "Would you like to try a breathing exercise together, or maybe talk about what's making it rough? I'm here to listen with my whole heart! 🫁💕"
                ],
                love: [
                    "Sending you the biggest, warmest hug ever! 🤗💕 You are so incredibly loved and cherished! Here's all the love! ✨",
                    "Here's all the love in the universe, just for you! 💕🌟💕 You deserve every bit of it and so much more! 🦋",
                    "Love love love coming your way! 💖✨💖 You are precious and wonderful exactly as you are! 🌸"
                ]
            }
        };

        // Affirmations
        this.affirmations = [
            "My body is wise and knows exactly what it's doing! 🌟",
            "I am worthy of love and care, especially from myself! 💕",
            "Periods are natural and I embrace my body's amazing abilities! 🌸",
            "I trust my body and treat it with infinite kindness! 🦋",
            "I am strong, capable, and beautifully human! ✨",
            "My feelings are valid and I honor them with compassion! 💙",
            "I deserve comfort, rest, and all good things! 🌙",
            "I am part of an incredible sisterhood of amazing humans! 👭",
            "My body deserves celebration, not shame! 🎉",
            "I am enough, exactly as I am, period or no period! 💫",
            "In India, I'm helping break period taboos just by learning! 🇮🇳",
            "My openness about periods helps other women feel less alone! 🤝",
            "I choose knowledge over shame, love over fear! 💖",
            "Every question I ask about periods helps normalize the conversation! 🗣️",
            "I am worthy of accurate information about my own body! 📚"
        ];

        // Self-care suggestions
        this.selfCareTips = [
            "Take the longest, most luxurious bubble bath ever! Add some lavender oil if you have it! 🛁✨",
            "Wrap yourself in the softest blanket and watch your favorite feel-good movie or show! 🧸🎬",
            "Make yourself a cup of warm herbal tea - chamomile, ginger, or tulsi - and breathe in the steam! ☕🌿",
            "Do some gentle stretching or yoga poses - even 5 minutes can make a huge difference! 🧘‍♀️💕",
            "Write in a journal about all the things you're grateful for, big and small! 📝✨",
            "Call or text a friend who makes you laugh until your cheeks hurt! 📞😂",
            "Put on your favorite music and have a little dance party in your room! 💃🎵",
            "Create a cozy nest with pillows and read something that makes you happy! 📚🏠",
            "Try some deep breathing - in through your nose for 4, hold for 4, out through your mouth for 6! 🫁",
            "Give yourself a gentle face massage or do a DIY face mask with kitchen ingredients! 🥒✨"
        ];

        // Crisis support resources for India
        this.crisisResources = [
            {
                name: "National Mental Health Helpline",
                number: "1800-591-0007",
                availability: "24/7",
                languages: "Hindi, English"
            },
            {
                name: "Vandrevala Foundation",
                number: "9999 666 555",
                availability: "24/7", 
                languages: "Hindi, English, Regional languages"
            },
            {
                name: "SNEHA Suicide Prevention",
                number: "044-24640050",
                availability: "24/7",
                languages: "English, Tamil"
            },
            {
                name: "Sumaitri (Delhi)",
                number: "011-23389090",
                availability: "24/7",
                languages: "Hindi, English"
            }
        ];

        // Yoga poses for periods
        this.yogaPoses = [
            {
                name: "Child's Pose (Balasana)",
                description: "Kneel on the floor, sit back on your heels, then fold forward with arms extended or by your sides. This gentle pose helps calm the mind and relieve back tension.",
                benefits: "Relieves back and neck tension, calms anxiety, helps with cramps",
                hold: "30 seconds to 2 minutes"
            },
            {
                name: "Cat-Cow Stretch",
                description: "Start on hands and knees. Arch your back and look up (cow), then round your spine and tuck your chin (cat). Move slowly between these positions.",
                benefits: "Increases spinal flexibility, massages organs, reduces cramps",
                repetitions: "8-10 slow, mindful movements"
            },
            {
                name: "Supine Twist",
                description: "Lie on your back, bring your knees to your chest, then slowly lower them to one side while keeping your shoulders on the ground. Hold and repeat on the other side.",
                benefits: "Relieves lower back tension, aids digestion, calms nervous system",
                hold: "30 seconds to 1 minute each side"
            },
            {
                name: "Legs Up the Wall (Viparita Karani)",
                description: "Lie near a wall and extend your legs up against it. Let your arms rest by your sides. Use a pillow under your lower back if needed.",
                benefits: "Improves circulation, reduces swelling, deeply relaxing",
                hold: "5-15 minutes"
            }
        ];

        // Breathing timer
        this.breathingTimer = null;
        this.breathingActive = false;

        this.init();
    }

    init() {
        this.loadUserData();
        this.setupEventListeners();
        this.startApp();
    }

    loadUserData() {
        const stored = localStorage.getItem('kavvsAppData');
        if (stored) {
            this.userData = { ...this.userData, ...JSON.parse(stored) };
        }
    }

    saveUserData() {
        localStorage.setItem('kavvsAppData', JSON.stringify(this.userData));
    }

    setupEventListeners() {
        // Navigation tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.currentTarget.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Chat input
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Mascot interactions
        const headerMascot = document.getElementById('headerMascot');
        if (headerMascot) {
            headerMascot.addEventListener('click', () => {
                this.changeMascotExpression();
                this.triggerFloatingHearts();
            });
        }

        // Certificate name input
        const certificateNameInput = document.getElementById('certificateName');
        if (certificateNameInput) {
            certificateNameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.generateCertificate();
                }
            });
        }
    }

    startApp() {
        // Show welcome modal for first-time users
        if (this.userData.firstVisit) {
            this.showModal('welcomeModal');
            this.userData.firstVisit = false;
            this.saveUserData();
        } else {
            // For returning users, start with a welcome back message
            setTimeout(() => {
                this.addMessage('luna', "Welcome back to Kavvs, beautiful! 💕 I missed you! How are you feeling today? 🌸");
            }, 1000);
        }

        // Start floating hearts animation
        this.startFloatingHearts();

        // Schedule periodic messages
        this.schedulePeriodicMessages();

        // Check for certificate eligibility
        this.checkCertificateEligibility();

        // Add initial welcome message to chat
        setTimeout(() => {
            if (this.userData.firstVisit) {
                const welcomeMsg = this.getRandomMessage('welcome');
                this.addMessage('luna', welcomeMsg);
            }
        }, 500);
    }

    // Certificate System
    checkCertificateEligibility() {
        if (!this.userData.certificateGenerated) {
            setTimeout(() => {
                if (!this.userData.certificateGenerated) {
                    this.showCertificateOffer();
                }
            }, 60000); // Show after 1 minute
        }
    }

    showCertificateOffer() {
        this.showModal('certificateModal');
        this.addMessage('luna', "🎉 Congratulations! You've spent time learning about periods with Kavvs! You've earned your Period Education Certificate! This shows you're helping break taboos in India! 🇮🇳✨");
    }

    generateCertificate() {
        const nameInput = document.getElementById('certificateName');
        const name = nameInput.value.trim();
        
        if (!name) {
            alert('Please enter your beautiful name! ✨');
            return;
        }

        // Show certificate preview
        document.getElementById('certificatePreview').style.display = 'block';
        document.getElementById('certificateNameDisplay').textContent = name;
        
        // Set current date
        const currentDate = new Date().toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.querySelector('.certificate-date').textContent = currentDate;

        this.userData.certificateGenerated = true;
        this.userData.certificateName = name;
        this.saveUserData();

        this.triggerFloatingHearts();
    }

    downloadCertificate() {
        // Create a canvas to render the certificate
        const certificateElement = document.getElementById('certificateDesign');
        
        // Use html2canvas library to convert the certificate to image
        // For now, we'll use a simple download method
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size for high quality (2x for retina)
        canvas.width = 800 * 2;
        canvas.height = 600 * 2;
        ctx.scale(2, 2);
        
        // Draw certificate background
        const gradient = ctx.createLinearGradient(0, 0, 800, 600);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(1, '#fefefe');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 800, 600);
        
        // Draw border
        ctx.strokeStyle = '#FFB6C1';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, 760, 560);
        
        // Inner border
        ctx.strokeStyle = '#E6E6FA';
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, 720, 520);
        
        // Title
        ctx.fillStyle = '#FFB6C1';
        ctx.font = 'bold 36px Quicksand, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Kavvs Period Education Certificate', 400, 120);
        
        // Subtitle
        ctx.fillStyle = '#E6E6FA';
        ctx.font = '24px Quicksand, sans-serif';
        ctx.fillText('Certified Period Awareness Advocate', 400, 160);
        
        // Name
        ctx.fillStyle = '#FFB6C1';
        ctx.font = 'bold 48px Quicksand, sans-serif';
        ctx.fillText(this.userData.certificateName, 400, 280);
        
        // Description
        ctx.fillStyle = '#2C2C2C';
        ctx.font = '18px Quicksand, sans-serif';
        const description = 'has successfully completed the Period Education Journey';
        ctx.fillText(description, 400, 320);
        const description2 = 'and is now equipped to break taboos and support menstrual wellness in India.';
        ctx.fillText(description2, 400, 350);
        
        // Signature
        ctx.fillStyle = '#FFB6C1';
        ctx.font = 'bold 20px Quicksand, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Kavya Sharma', 80, 480);
        ctx.font = '16px Quicksand, sans-serif';
        ctx.fillStyle = '#666';
        ctx.fillText('Creator & Full Stack Developer', 80, 500);
        ctx.fillText('Kavvs App', 80, 520);
        
        // Date
        ctx.textAlign = 'right';
        const currentDate = new Date().toLocaleDateString('en-IN');
        ctx.fillText(currentDate, 720, 500);
        
        // Download the certificate
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Kavvs-Period-Certificate-${this.userData.certificateName.replace(/\s+/g, '-')}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 'image/png', 1.0);

        this.addMessage('luna', "🎉 Your certificate has been downloaded! Share it proudly and help make India period-educated! You're amazing! 🇮🇳💕");
    }

    // Fact Modal System
    openFactModal(factId) {
        const fact = educationContent[factId];
        if (!fact) return;

        document.getElementById('factModalTitle').textContent = fact.title;
        document.getElementById('factModalIcon').textContent = fact.icon;
        document.getElementById('factModalContent').innerHTML = `<p>${fact.content}</p>`;
        
        const tipsList = document.getElementById('factModalTipsList');
        tipsList.innerHTML = '';
        
        fact.facts.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            tipsList.appendChild(li);
        });

        this.showModal('factModal');
        
        // Add contextual message
        setTimeout(() => {
            this.addMessage('luna', `Great question about "${fact.title}"! Knowledge is power, and you're becoming a period expert! 🌟📚`);
        }, 1000);
    }

    // Notification System
    async requestNotifications() {
        this.closeModal('welcomeModal');
        
        if (!('Notification' in window)) {
            this.addMessage('luna', "Your browser doesn't support notifications, but that's okay! I'll still be here to chat with you anytime in Kavvs! 💕");
            return;
        }

        this.showModal('notificationModal');
    }

    async enableNotifications() {
        try {
            const permission = await Notification.requestPermission();
            this.userData.notifications.permission = permission;
            
            if (permission === 'granted') {
                this.userData.notifications.enabled = true;
                this.closeModal('notificationModal');
                this.scheduleNotifications();
                this.showNotification('Kavvs 🌙', 'Yay! Now I can send you gentle reminders and lots of love throughout your day! 💕');
            } else {
                this.closeModal('notificationModal');
                this.addMessage('luna', "That's totally okay, beautiful! I'll still be right here in Kavvs whenever you need me! 💕");
            }
        } catch (error) {
            console.error('Error requesting notification permission:', error);
            this.closeModal('notificationModal');
        }
        
        this.saveUserData();
    }

    skipNotifications() {
        this.closeModal('notificationModal');
        this.addMessage('luna', "No problem at all, sweetie! I'll be right here in Kavvs whenever you need support! 🌸💕");
    }

    showNotification(title, body, options = {}) {
        if (this.userData.notifications.permission !== 'granted') return;

        const defaultOptions = {
            body: body,
            icon: '🌙',
            badge: '🌸',
            tag: 'kavvs-care',
            requireInteraction: false,
            silent: !this.userData.settings.soundEnabled,
            ...options
        };

        try {
            const notification = new Notification(title, defaultOptions);
            
            notification.onclick = () => {
                window.focus();
                notification.close();
            };

            setTimeout(() => {
                notification.close();
            }, 6000);

        } catch (error) {
            console.error('Error showing notification:', error);
        }
    }

    scheduleNotifications() {
        if (!this.userData.notifications.enabled) return;

        // Schedule daily notifications
        this.scheduleRepeatingNotification(
            this.userData.settings.notificationTimes.morning,
            'Good Morning Beautiful! 🌅',
            this.getRandomMessage('morning')
        );

        this.scheduleRepeatingNotification(
            this.userData.settings.notificationTimes.midday,
            'Midday Love Check! 💕',
            this.getRandomMessage('midday')
        );

        this.scheduleRepeatingNotification(
            this.userData.settings.notificationTimes.evening,
            'Evening Hugs from Kavvs! 🌙',
            this.getRandomMessage('evening')
        );
    }

    scheduleRepeatingNotification(time, title, body) {
        const [hours, minutes] = time.split(':').map(Number);
        const now = new Date();
        const scheduledTime = new Date();
        scheduledTime.setHours(hours, minutes, 0, 0);

        if (scheduledTime <= now) {
            scheduledTime.setDate(scheduledTime.getDate() + 1);
        }

        const timeUntilNotification = scheduledTime - now;

        setTimeout(() => {
            this.showNotification(title, body);
            // Schedule next day
            setInterval(() => {
                this.showNotification(title, this.getRandomMessage(time.includes('08') ? 'morning' : time.includes('14') ? 'midday' : 'evening'));
            }, 24 * 60 * 60 * 1000);
        }, timeUntilNotification);
    }

    schedulePeriodicMessages() {
        // Send encouraging messages every 2-4 hours
        const scheduleNext = () => {
            const delay = (2 + Math.random() * 2) * 60 * 60 * 1000; // 2-4 hours
            setTimeout(() => {
                const timeOfDay = this.getTimeOfDay();
                const message = this.getRandomMessage(timeOfDay);
                this.addMessage('luna', message);
                scheduleNext();
            }, delay);
        };
        
        // Occasionally mention the creator
        setTimeout(() => {
            const creatorMessage = this.getRandomMessage('creator');
            this.addMessage('luna', creatorMessage);
        }, 5 * 60 * 1000); // After 5 minutes
        
        // Start the cycle
        scheduleNext();
    }

    // Chat System
    addMessage(sender, text, expression = null) {
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;

        this.userData.totalMessages++;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        if (sender === 'luna') {
            const currentExpression = expression || this.getCurrentExpression(text);
            avatar.textContent = currentExpression;
            this.updateHeaderMascot(currentExpression);
        } else {
            avatar.textContent = '🌸';
        }
        
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.textContent = text;
        
        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        bubble.appendChild(time);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(bubble);
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Trigger floating hearts for Luna's loving messages
        if (sender === 'luna' && (text.includes('💕') || text.includes('🤗') || text.includes('love'))) {
            this.triggerFloatingHearts();
        }

        this.saveUserData();
    }

    sendMessage() {
        const input = document.getElementById('chatInput');
        if (!input) return;
        
        const message = input.value.trim();
        if (!message) return;
        
        this.addMessage('user', message);
        input.value = '';
        
        // Generate Luna's response
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage('luna', response);
        }, 800 + Math.random() * 1200); // Random delay for natural feel
    }

    sendQuickReply(replyType) {
        const replyMessages = {
            'good': 'I\'m feeling amazing! 🌟',
            'okay': 'I\'m okay today 🦋',
            'rough': 'Having a tough day 🥺',
            'love': 'Send me love! 💕'
        };
        
        const message = replyMessages[replyType];
        if (message) {
            this.addMessage('user', message);
            
            setTimeout(() => {
                const responses = this.messageBank.responses[replyType];
                const response = responses[Math.floor(Math.random() * responses.length)];
                this.addMessage('luna', response);
                
                // Follow up with specific support based on response
                if (replyType === 'rough') {
                    setTimeout(() => {
                        this.addMessage('luna', "Would you like me to guide you through a breathing exercise, show you some gentle yoga poses, or maybe share some self-care ideas? I'm here for whatever you need in Kavvs! 🤗💕");
                    }, 2000);
                } else if (replyType === 'love') {
                    this.triggerFloatingHearts();
                }
            }, 1000);
        }
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Enhanced keyword-based responses with Indian context
        if (lowerMessage.includes('period') || lowerMessage.includes('menstrual')) {
            return "Periods are such a natural part of life! 🌸 In India, we're working to break the silence around periods. Remember, every person's experience is unique and valid. You're part of an amazing sisterhood! 💕";
        }
        
        if (lowerMessage.includes('pain') || lowerMessage.includes('cramp')) {
            return "I'm sorry you're dealing with pain, sweetie! 💕 Try some gentle heat, deep breathing, or light movement. In India, many people find relief with ginger tea or turmeric milk too! If it's severe, don't hesitate to reach out to a healthcare provider! 🌸";
        }
        
        if (lowerMessage.includes('sad') || lowerMessage.includes('down') || lowerMessage.includes('depressed')) {
            return "I hear you, beautiful soul! 💕 Your feelings are completely valid. Sometimes we need extra gentleness with ourselves. Would you like to try a breathing exercise, hear an affirmation, or need some crisis support resources? 🤗";
        }
        
        if (lowerMessage.includes('chocolate') || lowerMessage.includes('craving')) {
            return "Yes! Treat yourself to that chocolate! 🍫 Dark chocolate actually has magnesium which can help with period symptoms. You have full permission to indulge! In Indian households, we also have amazing treats like dates and jaggery that can help! 💕";
        }
        
        if (lowerMessage.includes('tired') || lowerMessage.includes('exhausted')) {
            return "Your body might be asking for rest, and that's perfectly okay! 💤 Listen to those signals and be extra gentle with yourself. Maybe try some warm golden milk or just rest with a good book? You deserve all the comfort! 🌙💕";
        }

        if (lowerMessage.includes('india') || lowerMessage.includes('indian') || lowerMessage.includes('culture')) {
            return "You're so right to think about the Indian context! 🇮🇳 We're working together to change how periods are talked about in our culture. Every conversation like this helps break centuries of silence and shame. You're part of this beautiful change! ✨";
        }

        if (lowerMessage.includes('family') || lowerMessage.includes('parents') || lowerMessage.includes('mom')) {
            return "Family conversations about periods can be challenging in India! 👨‍👩‍👧‍👦 Start with sharing facts, be patient with older generations, and remember that change takes time. Your openness is already helping! Would you like some tips on how to start these conversations? 💕";
        }
        
        if (lowerMessage.includes('kavya') || lowerMessage.includes('creator')) {
            return "Kavya Sharma is amazing! 💻✨ She's a full-stack developer and data analyst who created Kavvs because she believes technology should help break social taboos and create safe learning spaces. She's passionate about addressing education gaps in Indian society! 🌟";
        }
        
        // Default supportive responses
        const defaultResponses = [
            "Thank you for sharing that with me, beautiful! 💕 How can I best support you today in Kavvs? 🌸",
            "I'm here to listen and help however I can! 🤗 What would feel most supportive right now? ✨",
            "Your feelings are always valid here in Kavvs! 💕 Is there anything specific you'd like to talk about or try? 🦋",
            "I'm so glad you're here with me in this safe space! 🌸 What would bring you the most comfort today? 💖"
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // UI Management
    switchTab(tabName) {
        // Update nav tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Update content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        document.getElementById(`${tabName}-section`).classList.add('active');

        // Add contextual message when switching to certain tabs
        if (tabName === 'learn') {
            setTimeout(() => {
                this.addMessage('luna', "Ready to learn some amazing things about your body? Knowledge is power, beautiful! Click on any fact card to learn more! 🌟📚");
            }, 500);
        } else if (tabName === 'comfort') {
            setTimeout(() => {
                this.addMessage('luna', "Time for some self-care and comfort! You deserve all the gentleness in the world! Try any of these tools whenever you need support! 🤗💕");
            }, 500);
        } else if (tabName === 'treats') {
            setTimeout(() => {
                this.addMessage('luna', "Treat time! You've earned every single one of these beautiful rewards just by being you! 🍫✨");
            }, 500);
        }
    }

    // Comfort Tools
    startBreathingExercise() {
        this.showModal('breathingModal');
        this.addMessage('luna', "Let's breathe together, beautiful! 🫁💕 This will help calm your mind and body! Take your time and be gentle with yourself!");
    }

    startBreathing() {
        const circle = document.getElementById('breathCircle');
        const instruction = document.getElementById('breathInstruction');
        
        if (!circle || !instruction) return;
        
        this.breathingActive = true;
        
        const breatheCycle = () => {
            if (!this.breathingActive) return;
            
            // Inhale phase (4 seconds)
            instruction.textContent = 'Breathe in slowly... 🌸';
            circle.classList.remove('exhale');
            circle.classList.add('inhale');
            
            setTimeout(() => {
                if (!this.breathingActive) return;
                
                // Hold phase (7 seconds)
                instruction.textContent = 'Hold gently... ✨';
                
                setTimeout(() => {
                    if (!this.breathingActive) return;
                    
                    // Exhale phase (8 seconds)
                    instruction.textContent = 'Breathe out slowly... 🦋';
                    circle.classList.remove('inhale');
                    circle.classList.add('exhale');
                    
                    setTimeout(() => {
                        if (this.breathingActive) {
                            breatheCycle(); // Continue the cycle
                        }
                    }, 8000);
                }, 7000);
            }, 4000);
        };
        
        breatheCycle();
    }

    stopBreathingExercise() {
        this.breathingActive = false;
        const circle = document.getElementById('breathCircle');
        const instruction = document.getElementById('breathInstruction');
        
        if (circle && instruction) {
            circle.classList.remove('inhale', 'exhale');
            instruction.textContent = 'Breathe with Luna 🌙';
        }
        
        this.closeModal('breathingModal');
        this.addMessage('luna', "Beautiful breathing! 🌸 You're taking such wonderful care of yourself! I'm so proud of you! 💕");
        this.triggerFloatingHearts();
    }

    showAffirmations() {
        const randomAffirmation = this.affirmations[Math.floor(Math.random() * this.affirmations.length)];
        this.addMessage('luna', `Here's a beautiful affirmation just for you: "${randomAffirmation}" You are absolutely incredible! 💖✨`);
        
        setTimeout(() => {
            this.addMessage('luna', "Would you like another affirmation, or shall I share some self-care ideas? Remember, you're worthy of all the love and kindness! 🌸💕");
        }, 3000);
    }

    showSelfCare() {
        const randomTip = this.selfCareTips[Math.floor(Math.random() * this.selfCareTips.length)];
        this.addMessage('luna', `Self-care idea for you: ${randomTip} You deserve all the comfort and care in the world! 💕`);
        
        setTimeout(() => {
            this.addMessage('luna', "Remember, self-care isn't selfish - it's necessary! What sounds most appealing to you right now? 🤗");
        }, 2500);
    }

    showEmergencyHug() {
        this.showModal('emergencyModal');
        this.triggerFloatingHearts();
        
        setTimeout(() => {
            this.addMessage('luna', "You're so incredibly brave for reaching out when things feel tough! 💪💕 I'm here with you every step of the way! You're not alone!");
        }, 1000);
    }

    showYogaPoses() {
        const randomPose = this.yogaPoses[Math.floor(Math.random() * this.yogaPoses.length)];
        this.addMessage('luna', `🧘‍♀️ Try this gentle yoga pose: **${randomPose.name}**\n\n${randomPose.description}\n\n**Benefits:** ${randomPose.benefits}\n**Hold for:** ${randomPose.hold}\n\nListen to your body and only do what feels good! 💕`);
        
        setTimeout(() => {
            this.addMessage('luna', "Yoga can be so healing during periods! Would you like another pose, or maybe try some breathing exercises? 🌸");
        }, 3000);
    }

    showCrisisSupport() {
        let supportMessage = "🆘 **Crisis Support Resources in India** 🆘\n\nIf you're going through a tough time, please know that help is available:\n\n";
        
        this.crisisResources.forEach(resource => {
            supportMessage += `**${resource.name}**\n📞 ${resource.number}\n🕒 Available: ${resource.availability}\n🗣️ Languages: ${resource.languages}\n\n`;
        });
        
        supportMessage += "You matter, you're not alone, and there are people who want to help! 💕🌸";
        
        this.addMessage('luna', supportMessage);
        
        setTimeout(() => {
            this.addMessage('luna', "Remember, reaching out for help is a sign of strength, not weakness. You're brave and you deserve support! 💪💕");
        }, 2000);
    }

    // Treats System
    unlockTreat(treatType) {
        const treatMessages = {
            chocolate: "🍫 CHOCOLATE PERMISSION SLIP ACTIVATED! 🍫\n\nOfficial permission granted by Kavvs to enjoy all the chocolate your heart desires! Doctor Luna's orders: indulge without any guilt! You've earned every delicious bite! 💕✨",
            bath: "🛁 BUBBLE BATH CERTIFICATE UNLOCKED! 🛁\n\nTime for the most luxurious, relaxing bath in the history of baths! Add bubbles, candles, music, whatever makes you happy! You deserve this incredible relaxation! 💕🌸",
            cozy: "🧸 COZY DAY PASS REDEEMED! 🧸\n\nOfficial permission from Kavvs to stay in your softest pajamas, wrap up in blankets, and do absolutely nothing productive! Today is about comfort and being gentle with yourself! 💕🌙",
            icecream: "🍦 ICE CREAM LICENSE GRANTED! 🍦\n\nYou now have full legal authority from Kavvs to eat ice cream for emotional support! Any flavor, any time, any amount! This license never expires! 💕🎉"
        };

        const message = treatMessages[treatType];
        this.addMessage('luna', message);
        
        // Add to favorites
        if (!this.userData.favoriteTreats.includes(treatType)) {
            this.userData.favoriteTreats.push(treatType);
            this.saveUserData();
        }
        
        this.triggerFloatingHearts();
        
        setTimeout(() => {
            this.addMessage('luna', "You are so worthy of treats and kindness! Never forget how special and amazing you are! 👑💕");
        }, 3000);
    }

    // Visual Effects
    changeMascotExpression() {
        const moods = this.mascot.moods;
        const randomMood = moods[Math.floor(Math.random() * moods.length)];
        const expression = this.mascot.expressions[randomMood];
        
        this.updateHeaderMascot(expression);
        
        const encouragements = [
            "Hi there, beautiful! 💕",
            "You're amazing! 🌟", 
            "Sending you love from Kavvs! 💖",
            "You've got this! 💪",
            "You're so special! ✨",
            "Kavvs loves you! 🌸"
        ];
        
        const randomEncouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
        this.addMessage('luna', randomEncouragement);
    }

    updateHeaderMascot(expression) {
        const headerMascot = document.getElementById('headerMascot');
        if (headerMascot) {
            headerMascot.textContent = expression;
        }
    }

    getCurrentExpression(text) {
        if (text.includes('💕') || text.includes('love')) return this.mascot.expressions.loving;
        if (text.includes('🎉') || text.includes('celebrate') || text.includes('Congratulations')) return this.mascot.expressions.celebrating;
        if (text.includes('🤗') || text.includes('hug')) return this.mascot.expressions.caring;
        if (text.includes('sorry') || text.includes('tough')) return this.mascot.expressions.worried;
        if (text.includes('amazing') || text.includes('wonderful')) return this.mascot.expressions.excited;
        return this.mascot.expressions.gentle;
    }

    startFloatingHearts() {
        setInterval(() => {
            this.createFloatingHeart();
        }, 3000);
    }

    triggerFloatingHearts() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createFloatingHeart();
            }, i * 200);
        }
    }

    createFloatingHeart() {
        const hearts = ['💕', '💖', '💗', '💝', '🌸', '✨', '🦋'];
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (3 + Math.random() * 2) + 's';
        
        const container = document.getElementById('floatingHearts');
        if (container) {
            container.appendChild(heart);
            
            setTimeout(() => {
                if (container.contains(heart)) {
                    container.removeChild(heart);
                }
            }, 5000);
        }
    }

    // Utility Functions
    getRandomMessage(category) {
        const messages = this.messageBank[category];
        if (!messages) return "You're amazing! 💕";
        return messages[Math.floor(Math.random() * messages.length)];
    }

    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour < 12) return 'morning';
        if (hour < 17) return 'midday';
        return 'evening';
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    showSettings() {
        this.addMessage('luna', "Settings aren't fully implemented yet, but your preferences are automatically saved in Kavvs! 💕 Is there something specific you'd like to adjust? 🌸");
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app = new KavvsApp();
    console.log('Kavvs App initialized! 🌙💕');
});

// Export for window access
window.KavvsApp = KavvsApp;
