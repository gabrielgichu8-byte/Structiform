function Chatbot({ isOpen, onToggle }) {
  try {
    const [messages, setMessages] = React.useState([
      { role: 'bot', text: 'Hello! Welcome to STRUCTIFORM - your premier interior design and consultancy partner. We transform spaces into beautiful, functional environments. How can I assist you today?' }
    ]);
    const [input, setInput] = React.useState('');
    const [isTyping, setIsTyping] = React.useState(false);
    const [selectedFilter, setSelectedFilter] = React.useState('all');
    const [showBookingForm, setShowBookingForm] = React.useState(false);
    const [showContactInfo, setShowContactInfo] = React.useState(false);
    const [contactData, setContactData] = React.useState(null);
    const [bookingForm, setBookingForm] = React.useState({
      firstName: '', lastName: '', email: '', phone: '', product: '', otherProduct: ''
    });

    React.useEffect(() => {
      loadContact();
    }, []);

    const loadContact = async () => {
      const result = await trickleListObjects('contact_info', 1, true);
      if (result.items.length > 0) {
        setContactData(result.items[0].objectData);
      }
    };

    const filters = [
      { id: 'all', label: 'All', icon: 'message-circle' },
      { id: 'services', label: 'Services', icon: 'briefcase' },
      { id: 'booking', label: 'Book', icon: 'calendar-check' },
      { id: 'contact', label: 'Contact', icon: 'phone' }
    ];

    const quickActions = [
      { text: 'View services', intent: 'services', icon: 'briefcase' },
      { text: 'Book now', intent: 'booking', icon: 'calendar-check' },
      { text: 'Contact info', intent: 'contact', icon: 'phone' }
    ];

    const preWrittenResponses = {
      services: "We offer professional interior design services including:\n\n• Living Room Design\n• Office Design\n• Kitchen Renovation\n• Bedroom Design\n• Bathroom Renovation\n• Full Home Renovation\n\nClick 'Book' to schedule a consultation!",
      pricing: "Our pricing varies based on project scope and requirements. Contact us for a free consultation and personalized quote tailored to your needs.",
      process: "Our design process: 1) Initial consultation 2) Design concept & planning 3) Implementation 4) Final walkthrough. Typically takes 4-8 weeks depending on project size.",
      portfolio: "Visit our Projects page to see our completed work across various categories including living rooms, offices, kitchens, and full renovations.",
      hours: "We're available Monday to Saturday, 8:00 AM - 6:00 PM. For urgent inquiries, please contact us directly via WhatsApp or call.",
      location: "We serve clients across the region. Contact us to discuss your project location and availability.",
      warranty: "We provide a comprehensive warranty on all our work. Specific terms depend on the project scope and materials used.",
      consultation: "We offer free initial consultations! Click 'Book' above or contact us directly to schedule your consultation.",
      timeline: "Project timelines vary: Small renovations (2-4 weeks), Full room designs (4-8 weeks), Complete home renovations (8-16 weeks).",
      default: null
    };

    const getPreWrittenResponse = (text) => {
      const lower = text.toLowerCase();
      
      // Check for greetings
      const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'];
      if (greetings.some(greeting => lower.includes(greeting))) {
        return "Hello! Welcome to STRUCTIFORM - your premier interior design and consultancy partner. We specialize in transforming spaces into beautiful, functional environments. From living rooms to complete home renovations, we bring your vision to life with expert craftsmanship and creative design solutions. How can I assist you today?";
      }
      
      if (lower.includes('service') || lower.includes('offer') || lower.includes('do you do') || lower.includes('what do you')) {
        return preWrittenResponses.services;
      }
      if (lower.includes('price') || lower.includes('cost') || lower.includes('how much') || lower.includes('budget') || lower.includes('expensive')) {
        return preWrittenResponses.pricing;
      }
      if (lower.includes('process') || lower.includes('how do') || lower.includes('work') || lower.includes('procedure')) {
        return preWrittenResponses.process;
      }
      if (lower.includes('portfolio') || lower.includes('project') || lower.includes('example') || lower.includes('previous work')) {
        return preWrittenResponses.portfolio;
      }
      if (lower.includes('hour') || lower.includes('open') || lower.includes('time') || lower.includes('when') || lower.includes('available')) {
        return preWrittenResponses.hours;
      }
      if (lower.includes('where') || lower.includes('location') || lower.includes('address') || lower.includes('area')) {
        return preWrittenResponses.location;
      }
      if (lower.includes('warranty') || lower.includes('guarantee') || lower.includes('after service')) {
        return preWrittenResponses.warranty;
      }
      if (lower.includes('consult') || lower.includes('meeting') || lower.includes('visit')) {
        return preWrittenResponses.consultation;
      }
      if (lower.includes('how long') || lower.includes('duration') || lower.includes('timeline') || lower.includes('take time')) {
        return preWrittenResponses.timeline;
      }
      return null;
    };

    const detectServiceFromMessage = (text) => {
      const lower = text.toLowerCase();
      if (lower.includes('living room')) return 'Living Room Design';
      if (lower.includes('office')) return 'Office Design';
      if (lower.includes('kitchen')) return 'Kitchen Renovation';
      if (lower.includes('bedroom')) return 'Bedroom Design';
      if (lower.includes('bathroom')) return 'Bathroom Renovation';
      if (lower.includes('full') && (lower.includes('home') || lower.includes('house'))) return 'Full Home Renovation';
      return '';
    };

    const handleQuickAction = async (action) => {
      setMessages([...messages, { role: 'user', text: action.text }]);
      setSelectedFilter(action.intent);
      
      if (action.intent === 'booking') {
        setShowBookingForm(true);
        setMessages(prev => [...prev, { role: 'bot', text: 'Please fill out the booking form below:' }]);
      } else if (action.intent === 'contact') {
        setShowContactInfo(true);
        setMessages(prev => [...prev, { role: 'bot', text: 'Here is our contact information:' }]);
      } else if (action.intent === 'services') {
        const response = preWrittenResponses.services;
        setMessages(prev => [...prev, { role: 'bot', text: response }]);
      }
    };

    const handlePhoneChange = (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value && !value.startsWith('254')) {
        value = '254' + value;
      }
      setBookingForm({...bookingForm, phone: value});
    };

    const handleBookingSubmit = async (e) => {
      e.preventDefault();
      const booking = {
        ...bookingForm,
        phone: '+' + bookingForm.phone,
        createdAt: new Date().toISOString()
      };
      await trickleCreateObject('booking', booking);
      setShowBookingForm(false);
      setBookingForm({ firstName: '', lastName: '', email: '', phone: '', product: '', otherProduct: '' });
      setMessages(prev => [...prev, 
        { role: 'bot', text: 'Thank you for booking! We will contact you shortly via WhatsApp or call.' }
      ]);
      setSelectedFilter('all');
    };

    const products = [
      'Living Room Design', 'Office Design', 'Kitchen Renovation',
      'Bedroom Design', 'Bathroom Renovation', 'Full Home Renovation', 'Other'
    ];

    const handleSend = async (customText = null) => {
      const messageText = customText || input;
      if (!messageText.trim()) return;

      const userMsg = { role: 'user', text: messageText };
      setMessages([...messages, userMsg]);
      setInput('');
      
      // Check if message is a booking request
      const lower = messageText.toLowerCase();
      const isBookingRequest = lower.includes('book') || lower.includes('schedule') || 
                               lower.includes('appointment') || lower.includes('reserve') ||
                               lower.includes('i want') || lower.includes('need');
      
      const detectedService = detectServiceFromMessage(messageText);
      
      if (isBookingRequest && detectedService) {
        setBookingForm(prev => ({...prev, product: detectedService}));
        setShowBookingForm(true);
        setSelectedFilter('booking');
        setMessages(prev => [...prev, { 
          role: 'bot', 
          text: `Great! I've prepared a booking form for ${detectedService}. Please fill in your personal details below.` 
        }]);
        return;
      }
      
      if (isBookingRequest && !detectedService) {
        setShowBookingForm(true);
        setSelectedFilter('booking');
        setMessages(prev => [...prev, { 
          role: 'bot', 
          text: 'I\'d be happy to help you book a service! Please fill out the form below with your details and select your preferred service.' 
        }]);
        return;
      }
      
      // Show typing animation immediately
      setIsTyping(true);

      // Check for pre-written response first
      const preWritten = getPreWrittenResponse(messageText);
      
      if (preWritten) {
        // Use pre-written response (much faster)
        setTimeout(() => {
          setIsTyping(false);
          setMessages(prev => [...prev, { role: 'bot', text: preWritten }]);
        }, 500);
      } else {
        // Use AI for complex queries with professional prompt
        const systemPrompt = `You are STRUCTIFORM's professional interior design assistant. Provide helpful, courteous responses about interior design services.

Services: Living Room Design, Office Design, Kitchen Renovation, Bedroom Design, Bathroom Renovation, Full Home Renovation.

Guidelines:
- Be professional, friendly, and concise (2-3 sentences max)
- For technical/complex questions you cannot answer confidently, respond: "That's a great question! For detailed information, I recommend speaking with our design team directly. You can reach us at +254712983253 or structiformltd@gmail.com."
- For pricing/quotes: Always suggest booking a consultation
- Stay positive and solution-oriented`;
        
        try {
          const response = await invokeAIAgent(systemPrompt, messageText);
          setIsTyping(false);
          
          // Check if AI response seems uncertain or too complex
          const responseLower = response.toLowerCase();
          const uncertainPhrases = ['i don\'t', 'not sure', 'cannot', 'unable', 'i\'m sorry'];
          const isUncertain = uncertainPhrases.some(phrase => responseLower.includes(phrase));
          
          if (isUncertain || response.length > 200) {
            // Show contact info for complex matters
            setMessages(prev => [...prev, { 
              role: 'bot', 
              text: "That's a detailed question! Our design specialists can provide you with comprehensive information.\n\n📞 Call/WhatsApp: +254712983253\n📧 Email: structiformltd@gmail.com\n\nOr click 'Contact' above to view all contact options." 
            }]);
          } else {
            setMessages(prev => [...prev, { role: 'bot', text: response }]);
          }
        } catch (error) {
          setIsTyping(false);
          setMessages(prev => [...prev, { 
            role: 'bot', 
            text: "I'd be happy to help! For detailed assistance, please contact our team:\n\n📞 +254712983253\n📧 structiformltd@gmail.com" 
          }]);
        }
      }
    };

    if (!isOpen) {
      return (
        <button
          onClick={onToggle}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-[var(--primary-color)] text-white rounded-full shadow-lg hover:bg-[var(--accent-color)] transition-all z-50"
        >
          <div className="icon-message-circle text-xl sm:text-2xl"></div>
        </button>
      );
    }

    return (
      <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-96 h-[100vh] sm:h-[550px] sm:rounded-2xl bg-white shadow-2xl flex flex-col z-50">
        <div className="bg-[var(--primary-color)] text-white p-4 rounded-t-2xl flex justify-between items-center">
          <h4 className="font-semibold">Chat with Us</h4>
          <button onClick={onToggle} className="text-white">
            <div className="icon-x text-xl"></div>
          </button>
        </div>

        <div className="flex space-x-2 p-3 border-b bg-gray-50 overflow-x-auto">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <div className={`icon-${filter.icon} text-sm`}></div>
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {showBookingForm ? (
              <div className="bg-white rounded-lg p-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold">Book a Service</h4>
                <button onClick={() => {
                  setShowBookingForm(false);
                  setSelectedFilter('all');
                }} className="text-gray-500 hover:text-gray-700">
                  <div className="icon-x text-lg"></div>
                </button>
              </div>
              <form onSubmit={handleBookingSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="First Name" value={bookingForm.firstName} onChange={e => setBookingForm({...bookingForm, firstName: e.target.value})} className="px-3 py-2 border rounded text-sm" required />
                  <input type="text" placeholder="Last Name" value={bookingForm.lastName} onChange={e => setBookingForm({...bookingForm, lastName: e.target.value})} className="px-3 py-2 border rounded text-sm" required />
                </div>
                <input type="email" placeholder="Email" value={bookingForm.email} onChange={e => setBookingForm({...bookingForm, email: e.target.value})} className="w-full px-3 py-2 border rounded text-sm" required />
                <input type="tel" placeholder="Phone +254..." value={bookingForm.phone} onChange={handlePhoneChange} className="w-full px-3 py-2 border rounded text-sm" required />
                <select value={bookingForm.product} onChange={e => setBookingForm({...bookingForm, product: e.target.value})} className="w-full px-3 py-2 border rounded text-sm" required>
                  <option value="">Choose a service</option>
                  {products.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                {bookingForm.product === 'Other' && (
                  <input type="text" placeholder="Specify Service" value={bookingForm.otherProduct} onChange={e => setBookingForm({...bookingForm, otherProduct: e.target.value})} className="w-full px-3 py-2 border rounded text-sm" required />
                )}
                <button type="submit" className="w-full px-4 py-2 bg-[var(--primary-color)] text-white rounded text-sm">Submit Booking</button>
              </form>
            </div>
          ) : showContactInfo && contactData ? (
            <div className="bg-white rounded-lg p-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold">Contact Information</h4>
                <button onClick={() => {
                  setShowContactInfo(false);
                  setSelectedFilter('all');
                }} className="text-gray-500 hover:text-gray-700">
                  <div className="icon-x text-lg"></div>
                </button>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <div className="icon-map-pin text-base text-blue-600 mt-1"></div>
                  <div><p className="text-gray-500 text-xs">Address</p><p>{contactData.address}</p></div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="icon-phone text-base text-green-600 mt-1"></div>
                  <div><p className="text-gray-500 text-xs">Phone</p><a href={`https://wa.me/${contactData.phone.replace(/\D/g, '')}`} target="_blank" className="text-[var(--primary-color)] hover:underline">{contactData.phone}</a></div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="icon-mail text-base text-purple-600 mt-1"></div>
                  <div><p className="text-gray-500 text-xs">Email</p><a href={`mailto:${contactData.email}`} className="text-[var(--primary-color)] hover:underline">{contactData.email}</a></div>
                </div>
                <div className="border-t pt-3 mt-3">
                  <p className="text-xs text-gray-500 mb-2">Follow Us</p>
                  <div className="flex space-x-2">
                    {contactData.whatsapp && <a href={contactData.whatsapp} target="_blank" className="w-8 h-8 bg-green-100 rounded flex items-center justify-center"><div className="icon-message-circle text-base text-green-600"></div></a>}
                    {contactData.instagram && <a href={contactData.instagram} target="_blank" className="w-8 h-8 bg-pink-100 rounded flex items-center justify-center"><div className="icon-instagram text-base text-pink-600"></div></a>}
                    {contactData.tiktok && <a href={contactData.tiktok} target="_blank" className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center"><div className="icon-music text-base text-gray-600"></div></a>}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${
                    msg.role === 'user' 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
              {messages.length === 1 && (
                <div className="grid grid-cols-1 gap-2 mt-3">
                  {quickActions.map((action, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickAction(action)}
                      className="flex items-center space-x-2 px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50 hover:border-[var(--primary-color)] transition-all"
                    >
                      <div className={`icon-${action.icon} text-lg text-[var(--primary-color)]`}></div>
                      <span className="font-medium">{action.text}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border rounded-lg text-sm"
            />
            <button onClick={() => handleSend()} className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg">
              <div className="icon-send text-lg"></div>
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Chatbot error:', error);
    return null;
  }
}