import type { Intent } from './types'

// Default intents for the chatbot
export const defaultIntents: Intent[] = [
  {
    id: '1',
    name: 'greeting',
    patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings'],
    responses: [
      'Hello! How can I help you today?',
      'Hi there! What can I assist you with?',
      'Hey! Nice to meet you. How may I help?',
      'Greetings! I\'m here to help you.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'farewell',
    patterns: ['bye', 'goodbye', 'see you', 'take care', 'later', 'farewell', 'have a good day'],
    responses: [
      'Goodbye! Have a great day!',
      'See you later! Take care!',
      'Bye! Feel free to come back anytime.',
      'Farewell! It was nice chatting with you.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'help',
    patterns: ['help', 'support', 'assist', 'need help', 'can you help', 'assistance', 'guide me'],
    responses: [
      'I\'m here to help! What do you need assistance with?',
      'Sure, I can help you. Please tell me more about your issue.',
      'I\'d be happy to assist. What\'s on your mind?',
      'Help is on the way! What can I do for you?',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'weather',
    patterns: ['weather', 'forecast', 'temperature', 'is it raining', 'sunny', 'cloudy', 'what\'s the weather'],
    responses: [
      'I can help with weather information. Please specify your location for accurate forecasts.',
      'For weather updates, I recommend checking a weather service. What location are you interested in?',
      'Weather varies by location. Where would you like to know the weather for?',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    name: 'time',
    patterns: ['time', 'what time', 'current time', 'clock', 'what\'s the time', 'time now'],
    responses: [
      `The current time is ${new Date().toLocaleTimeString()}.`,
      'I can tell you the time! It depends on your timezone though.',
      'Time flies! Let me check the current time for you.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    name: 'thanks',
    patterns: ['thanks', 'thank you', 'appreciate', 'grateful', 'cheers', 'thx'],
    responses: [
      'You\'re welcome! Happy to help.',
      'My pleasure! Let me know if you need anything else.',
      'Anytime! I\'m here if you have more questions.',
      'Glad I could help! Take care.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '7',
    name: 'about',
    patterns: ['who are you', 'what are you', 'about you', 'tell me about yourself', 'your name', 'introduce yourself'],
    responses: [
      'I\'m an AI chatbot designed to assist you with various queries. I can help with general questions and provide information.',
      'I\'m your friendly AI assistant! I\'m here to help answer questions and have conversations.',
      'I\'m a chatbot created to make your experience better. Feel free to ask me anything!',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '8',
    name: 'joke',
    patterns: ['joke', 'tell me a joke', 'funny', 'make me laugh', 'humor', 'something funny'],
    responses: [
      'Why don\'t scientists trust atoms? Because they make up everything!',
      'What do you call a fake noodle? An impasta!',
      'Why did the scarecrow win an award? He was outstanding in his field!',
      'I told my wife she was drawing her eyebrows too high. She looked surprised.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '9',
    name: 'status',
    patterns: ['how are you', 'how\'s it going', 'what\'s up', 'how do you do', 'are you okay', 'you good'],
    responses: [
      'I\'m doing great, thanks for asking! How can I help you?',
      'All systems operational! What can I do for you today?',
      'I\'m here and ready to assist! What\'s on your mind?',
      'Fantastic! Ready to help with whatever you need.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  // E-commerce Support Intents
  {
    id: '10',
    name: 'order_status',
    patterns: [
      'where is my order',
      'order status',
      'track my order',
      'track order',
      'tracking number',
      'when will my order arrive',
      'order tracking',
      'check order',
      'my order',
      'package status',
      'where is my package',
      'delivery status',
      'has my order shipped',
      'order shipped',
      'when will it arrive',
      'estimated delivery',
      'order update',
    ],
    responses: [
      'I can help you track your order! Please provide your order number and I\'ll look up the status for you.',
      'To check your order status, I\'ll need your order number or the email address used for the purchase. You can also track it directly on our website under "My Orders".',
      'Your order tracking information is available in your account. Would you like me to guide you through checking it, or do you have your order number handy?',
      'I\'d be happy to help track your package! Please share your order number (found in your confirmation email) and I\'ll get you the latest status.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '11',
    name: 'refund',
    patterns: [
      'refund',
      'get my money back',
      'return and refund',
      'refund status',
      'when will i get my refund',
      'refund request',
      'request refund',
      'cancel and refund',
      'money back',
      'refund policy',
      'how to get refund',
      'refund not received',
      'where is my refund',
      'refund process',
      'initiate refund',
    ],
    responses: [
      'I can help with your refund request. Refunds are typically processed within 5-7 business days after we receive your return. Can you provide your order number?',
      'For refund inquiries, please note: refunds are issued to the original payment method within 5-7 business days of return approval. Would you like to check a refund status or start a new request?',
      'I\'d be happy to assist with your refund! Our policy allows returns within 30 days of purchase. Please share your order number and reason for the refund.',
      'Refunds are processed automatically once your return is received and inspected. If it\'s been more than 10 business days, please provide your order number and I\'ll investigate.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '12',
    name: 'return',
    patterns: [
      'return',
      'return item',
      'return product',
      'how to return',
      'return policy',
      'start a return',
      'return process',
      'send back',
      'return label',
      'return shipping',
      'exchange item',
      'exchange product',
      'wrong item',
      'defective item',
      'damaged item',
    ],
    responses: [
      'I can help you with a return! You can initiate a return within 30 days of delivery. Would you like me to start the return process? I\'ll need your order number.',
      'To return an item: 1) Go to your orders, 2) Select the item to return, 3) Print the prepaid label, 4) Ship it back. Would you like detailed guidance?',
      'Our return policy allows 30-day returns for most items. Defective or damaged items can be returned within 60 days. Do you have your order number ready?',
      'I\'ll help you return your item. For exchanges, we recommend returning the original and placing a new order to ensure availability. What would you like to do?',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '13',
    name: 'shipping',
    patterns: [
      'shipping',
      'shipping cost',
      'shipping options',
      'free shipping',
      'delivery time',
      'how long to ship',
      'shipping methods',
      'express shipping',
      'standard shipping',
      'overnight shipping',
      'international shipping',
      'ship to',
      'delivery options',
      'shipping rates',
      'shipping fee',
    ],
    responses: [
      'We offer several shipping options: Standard (5-7 days, free over $50), Express (2-3 days, $9.99), and Overnight ($19.99). Which would you prefer?',
      'Shipping times vary by method: Standard takes 5-7 business days, Express 2-3 days. Free shipping is available on orders over $50!',
      'Our shipping rates depend on your location and chosen speed. Standard shipping is free for orders over $50. Would you like to know rates for a specific destination?',
      'We ship worldwide! Domestic orders typically arrive in 5-7 days (standard) or 2-3 days (express). International shipping takes 7-14 business days.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '14',
    name: 'product_info',
    patterns: [
      'product information',
      'product details',
      'tell me about',
      'product specs',
      'specifications',
      'product features',
      'is this product',
      'does this product',
      'product description',
      'more info',
      'what is this product',
      'product availability',
      'in stock',
      'out of stock',
      'when back in stock',
      'product size',
      'product color',
      'available colors',
      'available sizes',
    ],
    responses: [
      'I\'d be happy to provide product information! Which product are you interested in? You can share the product name or SKU.',
      'For detailed product specs and features, please let me know which item you\'re looking at. I can also help check stock availability.',
      'I can help with product details, sizing, colors, and availability. Which product would you like to know more about?',
      'Product information including materials, dimensions, and care instructions can be found on each product page. What specific item do you need info on?',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '15',
    name: 'payment',
    patterns: [
      'payment',
      'payment methods',
      'how to pay',
      'credit card',
      'debit card',
      'paypal',
      'apple pay',
      'payment options',
      'payment failed',
      'card declined',
      'payment issue',
      'payment not working',
      'installments',
      'buy now pay later',
      'payment plan',
    ],
    responses: [
      'We accept Visa, Mastercard, American Express, PayPal, Apple Pay, and Google Pay. We also offer Buy Now, Pay Later through Klarna and Afterpay.',
      'Having payment issues? Try checking your card details, ensuring sufficient funds, or try a different payment method. I can help troubleshoot!',
      'Our payment options include all major credit cards, PayPal, and digital wallets. For larger purchases, you can split payments with Klarna or Afterpay.',
      'If your payment was declined, please verify your card information and billing address match. You can also try a different card or PayPal.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '16',
    name: 'cancel_order',
    patterns: [
      'cancel order',
      'cancel my order',
      'order cancellation',
      'stop my order',
      'don\'t want the order',
      'cancel purchase',
      'how to cancel',
      'can i cancel',
      'cancellation',
      'void order',
    ],
    responses: [
      'I can help cancel your order if it hasn\'t shipped yet. Please provide your order number and I\'ll check its status right away.',
      'Orders can be cancelled within 1 hour of placement, or before shipping. After that, you\'ll need to return the item. What\'s your order number?',
      'To cancel your order, I\'ll need to verify it hasn\'t been processed for shipping. Please share your order number and I\'ll assist immediately.',
      'If your order has already shipped, cancellation isn\'t possible, but you can refuse delivery or return it for a full refund. Let me check your order status.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '17',
    name: 'discount_promo',
    patterns: [
      'discount',
      'coupon',
      'promo code',
      'discount code',
      'promotion',
      'sale',
      'offer',
      'deals',
      'coupon code',
      'voucher',
      'percentage off',
      'save money',
      'special offer',
      'student discount',
      'first order discount',
    ],
    responses: [
      'Looking for discounts? Sign up for our newsletter to get 15% off your first order! We also have ongoing sales in our "Deals" section.',
      'Current promotions: Use code WELCOME15 for 15% off your first order. Check our website for seasonal sales and clearance items!',
      'We offer student discounts (10%), military discounts (15%), and regular flash sales. Follow us on social media for exclusive promo codes!',
      'To apply a promo code, enter it at checkout in the "Discount Code" field. Having trouble? Make sure the code is valid and meets minimum requirements.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '18',
    name: 'account',
    patterns: [
      'my account',
      'account settings',
      'login',
      'sign in',
      'password reset',
      'forgot password',
      'create account',
      'register',
      'update account',
      'change email',
      'change password',
      'account locked',
      'can\'t login',
      'sign up',
    ],
    responses: [
      'I can help with account issues! For password resets, click "Forgot Password" on the login page. What specific account help do you need?',
      'To access your account, go to our website and click "Sign In". If you\'ve forgotten your password, use the reset link sent to your email.',
      'Account management options include updating your email, password, and preferences. You can access these in "My Account" > "Settings".',
      'Having trouble logging in? Try resetting your password or clearing your browser cache. If the issue persists, I can help troubleshoot further.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '19',
    name: 'complaint',
    patterns: [
      'complaint',
      'complain',
      'unhappy',
      'dissatisfied',
      'bad experience',
      'poor service',
      'not satisfied',
      'problem with order',
      'issue with',
      'speak to manager',
      'escalate',
      'file complaint',
      'terrible',
      'worst',
      'disappointed',
    ],
    responses: [
      'I\'m sorry to hear you\'re unhappy. Your feedback is important to us. Please share the details of your experience and I\'ll do my best to make it right.',
      'I apologize for any inconvenience. I want to resolve this for you. Can you please describe the issue? I\'ll escalate to our support team if needed.',
      'We take all complaints seriously. Please share your order number and describe the problem. I\'ll work to find a solution immediately.',
      'I\'m truly sorry for your experience. Let me help resolve this. What happened, and how can we make it right for you?',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '20',
    name: 'live_agent',
    patterns: [
      'talk to human',
      'speak to agent',
      'real person',
      'human agent',
      'customer service',
      'live chat',
      'live support',
      'representative',
      'talk to someone',
      'connect me',
      'transfer',
      'human support',
    ],
    responses: [
      'I\'d be happy to connect you with a live agent. Our support team is available Mon-Fri 9AM-6PM EST. Would you like me to transfer you now?',
      'Of course! I can transfer you to a human representative. Please hold while I connect you, or you can call us directly at 1-800-XXX-XXXX.',
      'I understand you\'d prefer to speak with a person. Let me connect you to our support team. While you wait, is there anything I can help with?',
      'Connecting you to a live agent now. Our team will assist you shortly. Average wait time is under 2 minutes.',
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

// Common words to filter out for better matching
const stopWords = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
  'may', 'might', 'must', 'shall', 'can', 'need', 'dare', 'ought', 'used',
  'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'as', 'into',
  'through', 'during', 'before', 'after', 'above', 'below', 'between',
  'and', 'but', 'or', 'nor', 'so', 'yet', 'both', 'either', 'neither',
  'not', 'only', 'own', 'same', 'than', 'too', 'very', 'just', 'also',
  'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', 'your',
  'yours', 'yourself', 'yourselves', 'he', 'him', 'his', 'himself', 'she',
  'her', 'hers', 'herself', 'it', 'its', 'itself', 'they', 'them', 'their',
  'please', 'tell', 'know', 'about', 'me',
])

// Normalize and tokenize text, removing stop words
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 1 && !stopWords.has(word))
}

// Similarity calculation using Jaccard index, token matching, and keyword extraction
export function calculateSimilarity(input: string, pattern: string): number {
  const inputLower = input.toLowerCase()
  const patternLower = pattern.toLowerCase()
  
  // Direct substring match (highest priority)
  if (inputLower.includes(patternLower) || patternLower.includes(inputLower)) {
    return 0.9
  }
  
  // Tokenize with stop word removal for better matching
  const inputTokens = tokenize(input)
  const patternTokens = tokenize(pattern)
  
  if (inputTokens.length === 0 || patternTokens.length === 0) {
    return 0
  }
  
  const inputSet = new Set(inputTokens)
  const patternSet = new Set(patternTokens)
  
  // Check if all pattern tokens are in input (good for "what is X" queries)
  const patternMatchCount = [...patternSet].filter(token => inputSet.has(token)).length
  const patternCoverage = patternMatchCount / patternSet.size
  
  // Jaccard similarity
  const intersection = new Set([...inputSet].filter(x => patternSet.has(x)))
  const union = new Set([...inputSet, ...patternSet])
  const jaccardScore = intersection.size / union.size
  
  // Weighted score: favor pattern coverage for question-answer matching
  const weightedScore = patternCoverage * 0.7 + jaccardScore * 0.3
  
  return weightedScore
}

// Find the best matching intent for a given query
export function findIntent(query: string, intents: Intent[]): { intent: Intent | null; confidence: number } {
  let bestIntent: Intent | null = null
  let bestConfidence = 0
  
  const queryLower = query.toLowerCase().trim()
  
  // First pass: look for specific intents (skip generic ones like "definition")
  const specificIntents = intents.filter(i => i.name !== 'definition')
  const genericIntents = intents.filter(i => i.name === 'definition')
  
  for (const intent of specificIntents) {
    for (const pattern of intent.patterns) {
      const similarity = calculateSimilarity(queryLower, pattern)
      
      if (similarity > bestConfidence) {
        bestConfidence = similarity
        bestIntent = intent
      }
    }
  }
  
  // If no good specific match found, try generic intents
  if (bestConfidence < 0.15) {
    for (const intent of genericIntents) {
      for (const pattern of intent.patterns) {
        const similarity = calculateSimilarity(queryLower, pattern)
        
        if (similarity > bestConfidence) {
          bestConfidence = similarity
          bestIntent = intent
        }
      }
    }
  }
  
  // Lower threshold for accepting an intent (0.15 instead of 0.2)
  if (bestConfidence < 0.15) {
    return { intent: null, confidence: 0 }
  }
  
  return { intent: bestIntent, confidence: bestConfidence }
}

// Get a random response from an intent
export function getRandomResponse(intent: Intent): string {
  const responses = intent.responses
  return responses[Math.floor(Math.random() * responses.length)]
}
