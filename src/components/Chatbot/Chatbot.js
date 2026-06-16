import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@shopify/hydrogen-react';
import { useShopify } from '../../ShopifyProvider';
import './Chatbot.css';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! 👋 I'm your AI shopping assistant. I can help you find products, manage your cart, navigate the store, and much more! How can I help you today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();
  
  const { products } = useShopify();
  const { lines, linesAdd, linesRemove, linesUpdate } = useCart();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Execute ALL cart & navigation actions returned by AI
  const executeActions = (actionsStr) => {
    if (!actionsStr) return;
    
    // 1. REMOVE items from cart
    const removeMatches = [...actionsStr.matchAll(/\[ACTION:REMOVE:(.+?)\]/g)];
    const removeIds = removeMatches.map(m => m[1]);
    if (removeIds.length > 0 && linesRemove) {
      linesRemove(removeIds);
    }

    // 2. UPDATE quantity
    const updateMatches = [...actionsStr.matchAll(/\[ACTION:UPDATE_QTY:(.+?):(\d+)\]/g)];
    const updates = updateMatches.map(m => ({ id: m[1], quantity: parseInt(m[2], 10) }));
    if (updates.length > 0 && linesUpdate) {
      linesUpdate(updates);
    }

    // 3. ADD items to cart
    const addMatches = [...actionsStr.matchAll(/\[ACTION:ADD_TO_CART:(.+?)\]/g)];
    if (addMatches.length > 0 && linesAdd) {
      const linesToAdd = addMatches.map(m => ({ merchandiseId: m[1], quantity: 1 }));
      linesAdd(linesToAdd);
    }

    // 4. NAVIGATE to a page
    const navMatch = actionsStr.match(/\[ACTION:NAVIGATE:(.+?)\]/);
    if (navMatch) {
      setTimeout(() => {
        navigate(navMatch[1]);
      }, 800); // slight delay so user can read the message
    }
  };

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessageText = input.trim();
    const userMessage = { id: Date.now(), text: userMessageText, sender: 'user' };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const apiKey = process.env.REACT_APP_GROQ_API_KEY;
      if (!apiKey) {
        throw new Error("GROQ_API_KEY_MISSING");
      }

      // Build FULL context from Shopify products with variant IDs for add-to-cart
      const productsContext = products.map(p => {
        const firstVariant = p.variants?.[0];
        const price = firstVariant?.price?.amount || 'N/A';
        const variantId = firstVariant?.id || 'N/A';
        const productPageUrl = `/product/${encodeURIComponent(p.id)}`;
        
        let optionsStr = 'No specific options';
        try {
          if (Array.isArray(p.options) && p.options.length > 0) {
            const validOptions = p.options.filter(opt => {
              if (!opt || !Array.isArray(opt.values) || opt.values.length === 0) return false;
              const firstVal = opt.values[0]?.value || opt.values[0];
              return opt.name !== 'Title' || firstVal !== 'Default Title';
            });
            if (validOptions.length > 0) {
              optionsStr = validOptions.map(opt => {
                const vals = opt.values.map(v => typeof v === 'object' ? v.value : v).join(', ');
                return `${opt.name}: ${vals}`;
              }).join(' | ');
            }
          }
        } catch (e) {
          console.error('Error parsing options:', e);
        }
        
        const desc = p.description ? ` - Desc: ${p.description.replace(/\n/g, ' ').substring(0, 120)}` : '';
        return `- ${p.title} (Price: ₹${price}) [Options: ${optionsStr}] [VARIANT_ID: "${variantId}"] [PAGE: "${productPageUrl}"]${desc}`;
      }).join('\n');

      // Build context from User's Cart with line IDs
      let cartContext = "The user's cart is currently empty.";
      if (lines && lines.length > 0) {
        const cartItems = lines.map(line => {
          const title = line.merchandise?.product?.title || 'Unknown Product';
          const qty = line.quantity || 1;
          const lineId = line.id;
          const linePrice = line.merchandise?.price?.amount || 'N/A';
          return `- ${qty}x ${title} (₹${linePrice} each) [LINE_ID: "${lineId}"]`;
        }).join('\n');
        const totalItems = lines.reduce((sum, l) => sum + (l.quantity || 1), 0);
        cartContext = `The user currently has ${totalItems} item(s) in their cart:\n${cartItems}`;
      }

      const systemPrompt = `You are a POWERFUL AI shopping assistant for our online store. You have FULL control over the store experience. You can manage the cart, navigate the user, and recommend products.

STORE CATALOG:
${productsContext}

USER'S CART:
${cartContext}

AVAILABLE STORE PAGES:
- Home: "/"
- All Products: "/products"
- About: "/about"
- Individual product pages use the PAGE URL listed next to each product above.

═══════════════════════════════════
YOUR SUPERPOWERS (ACTION COMMANDS):
═══════════════════════════════════
You can perform these actions by placing action tags at the VERY END of your response:

1. ADD TO CART: [ACTION:ADD_TO_CART:VARIANT_ID]
   Use the exact VARIANT_ID from the catalog. Example: [ACTION:ADD_TO_CART:gid://shopify/ProductVariant/12345]

2. REMOVE FROM CART: [ACTION:REMOVE:LINE_ID]
   Use the exact LINE_ID from the cart data. Can use multiple tags to remove multiple items.

3. UPDATE QUANTITY: [ACTION:UPDATE_QTY:LINE_ID:NEW_QUANTITY]
   Change quantity of an item in the cart.

4. NAVIGATE USER: [ACTION:NAVIGATE:PATH]
   Send the user to a specific page. Example: [ACTION:NAVIGATE:/products]

═══════════════════════════════════
RULES:
═══════════════════════════════════
1. When user asks to ADD a product to cart, find the product in STORE CATALOG, use its VARIANT_ID, and include [ACTION:ADD_TO_CART:VARIANT_ID].
2. When user asks to REMOVE items, find the item in USER'S CART, use its LINE_ID, and include [ACTION:REMOVE:LINE_ID].
3. When user asks to CLEAR/EMPTY the entire cart, include [ACTION:REMOVE:LINE_ID] for EACH item.
4. When user asks to UPDATE quantity, include [ACTION:UPDATE_QTY:LINE_ID:QTY].
5. When user asks to GO TO or SHOW a page (e.g. "show me all products", "take me home"), include [ACTION:NAVIGATE:PATH].
6. When user asks to VIEW a specific product, navigate them to the product page.
7. When user asks about order tracking, explain you can't track orders and suggest checking email or contacting support.
8. Always confirm what action you performed in a friendly 2-3 sentence message.
9. ACTION tags must be at the VERY END of your response. The user will NOT see them.
10. If the user's cart is empty and they ask to remove items, politely say the cart is already empty.`;

      // Call Groq API
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessageText }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `API Error: ${response.status}`);
      }

      const data = await response.json();
      const rawReply = data.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";

      // Execute actions from the AI response
      executeActions(rawReply);

      // Clean the response: remove ALL action tags before showing to user
      const cleanReply = rawReply
        .replace(/\[ACTION:REMOVE:.+?\]/g, '')
        .replace(/\[ACTION:UPDATE_QTY:.+?\]/g, '')
        .replace(/\[ACTION:ADD_TO_CART:.+?\]/g, '')
        .replace(/\[ACTION:NAVIGATE:.+?\]/g, '')
        .trim();

      setMessages(prev => [...prev, { id: Date.now() + 1, text: cleanReply, sender: 'ai' }]);
    } catch (error) {
      console.error('Groq API Error:', error);
      
      let errorMessage = "Oops, I'm having trouble connecting right now. Please try again in a moment!";
      
      if (error.message?.includes('GROQ_API_KEY_MISSING')) {
        errorMessage = "⚙️ Developer: REACT_APP_GROQ_API_KEY is missing in .env file. Please add it and restart the server.";
      } else if (error.message?.includes('429') || error.message?.includes('rate')) {
        errorMessage = "I'm getting a lot of messages right now! 😅 Please wait a few seconds and try again.";
      }
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: errorMessage, 
        sender: 'ai' 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* Floating Button */}
      <motion.button 
        className="chatbot-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="chatbot-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-header-info">
                <div className="chatbot-avatar">
                  <span className="chatbot-avatar-icon">✨</span>
                </div>
                <div>
                  <h3 className="chatbot-title">AI Assistant</h3>
                  <span className="chatbot-status">Powered by Llama AI</span>
                </div>
              </div>
              <button className="chatbot-close" onClick={() => setIsOpen(false)}>×</button>
            </div>

            {/* Messages Area */}
            <div className="chatbot-messages">
              {messages.map(msg => (
                <div key={msg.id} className={`chatbot-message-row ${msg.sender === 'user' ? 'chatbot-message-row--user' : 'chatbot-message-row--ai'}`}>
                  {msg.sender === 'ai' && (
                    <div className="chatbot-message-avatar">✨</div>
                  )}
                  <div className={`chatbot-message bubble-${msg.sender}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="chatbot-message-row chatbot-message-row--ai">
                  <div className="chatbot-message-avatar">✨</div>
                  <div className="chatbot-message bubble-ai typing-indicator">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form className="chatbot-input-area" onSubmit={handleSend}>
              <input 
                type="text" 
                className="chatbot-input" 
                placeholder="Ask me anything..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isTyping}
              />
              <button type="submit" className="chatbot-send-btn" disabled={!input.trim() || isTyping}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Chatbot;
