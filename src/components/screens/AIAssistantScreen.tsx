import { useState, useRef, useEffect } from 'react';
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { 
  Send, 
  Camera, 
  Image as ImageIcon, 
  Bot, 
  User,
  Loader2,
  Paperclip,
  X
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  image?: string;
}

export function AIAssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI assistant for dog care. I can help answer questions about your dog's health, behavior, nutrition, and more. You can also send me photos for analysis!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length]);

  const getMockAIResponse = (userMessage: string, hasImage: boolean = false): string => {
    if (hasImage) {
      const imageResponses = [
        "Based on the photo, your dog looks healthy and alert! The coat appears shiny and the eyes are bright. I'd recommend continuing your current care routine.",
        "From what I can see in the image, your dog seems to be in good condition. The posture looks normal and there are no obvious signs of distress.",
        "Great photo! Your dog appears comfortable and well-cared for. If you have any specific concerns about what you're seeing, feel free to ask!"
      ];
      return imageResponses[Math.floor(Math.random() * imageResponses.length)];
    }

    const message = userMessage.toLowerCase();
    
    if (message.includes('food') || message.includes('feed') || message.includes('eat')) {
      return "For feeding, I recommend high-quality dog food appropriate for your dog's age and size. Adult dogs typically eat twice daily, but puppies may need 3-4 meals. Always provide fresh water!";
    }
    
    if (message.includes('exercise') || message.includes('walk') || message.includes('play')) {
      return "Regular exercise is crucial! Most dogs need 30 minutes to 2 hours daily, depending on breed and age. Walking, playing fetch, and mental stimulation are all great options.";
    }
    
    if (message.includes('health') || message.includes('sick') || message.includes('vet')) {
      return "Regular vet checkups are essential - annually for healthy adult dogs, more frequently for puppies and senior dogs. Watch for changes in appetite, behavior, or bathroom habits.";
    }
    
    if (message.includes('behavior') || message.includes('train') || message.includes('bark')) {
      return "Positive reinforcement training works best! Consistency and patience are key. If you're dealing with specific behavioral issues, consider consulting a professional dog trainer.";
    }
    
    if (message.includes('groom') || message.includes('brush') || message.includes('bath')) {
      return "Regular brushing helps maintain coat health and reduces shedding. Most dogs need baths every 4-6 weeks unless they get dirty. Don't forget nail trims and dental care!";
    }
    
    return "That's a great question about dog care! I'm here to help with any concerns about your furry friend's health, nutrition, behavior, or general wellness. What specific aspect would you like to know more about?";
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() && !selectedImage) return;

    const messageText = inputText.trim() || (selectedImage ? "I've shared a photo with you." : "");
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isUser: true,
      timestamp: new Date(),
      image: selectedImage || undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setSelectedImage(null);
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getMockAIResponse(messageText, !!selectedImage),
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);

      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(50);
      }

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I'm having trouble responding right now. Please try again in a moment.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, or WebP)');
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        alert('Image file is too large. Please select an image under 10MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.onerror = () => {
        alert('Error reading the image file. Please try again.');
      };
      reader.readAsDataURL(file);
    }
  };

  const clearSelectedImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/90 px-4 py-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
            <Bot size={20} className="text-primary" />
          </div>
          <div>
            <h1 className="font-semibold text-white">AI Assistant</h1>
            <p className="text-sm text-white/80">Your dog care companion</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[85%] ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                message.isUser 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-secondary text-secondary-foreground'
              }`}>
                {message.isUser ? <User size={16} /> : <Bot size={16} />}
              </div>

              {/* Message Bubble */}
              <div className={`rounded-lg p-3 ${
                message.isUser
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-card-foreground border border-border'
              }`}>
                {message.image && (
                  <div className="mb-2">
                    <ImageWithFallback
                      src={message.image}
                      alt="Shared image"
                      className="w-full max-w-48 h-32 object-cover rounded-lg"
                    />
                  </div>
                )}
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-2 opacity-70 ${
                  message.isUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="w-8 h-8 bg-secondary text-secondary-foreground rounded-lg flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="bg-card border border-border rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Loader2 size={16} className="text-muted-foreground animate-spin" />
                  <span className="text-sm text-muted-foreground">AI is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Image Preview */}
      {selectedImage && (
        <div className="px-4 pb-2">
          <div className="bg-card border border-border rounded-lg p-3">
            <div className="flex items-center space-x-3">
              <ImageWithFallback
                src={selectedImage}
                alt="Selected image"
                className="w-12 h-12 object-cover rounded-md"
              />
              <div className="flex-1">
                <p className="text-sm font-medium">Image ready to send</p>
                <p className="text-xs text-muted-foreground">Add a message or send as is</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearSelectedImage}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="px-4 pb-4">
        <div className="bg-card border border-border rounded-lg p-3 shadow-sm">
          <div className="flex items-end space-x-2">
            {/* Upload Photo Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0"
            >
              <Paperclip size={18} />
            </Button>

            {/* Text Input */}
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type or upload a photo..."
              className="flex-1 resize-none bg-transparent border-none outline-none max-h-20 py-2 px-1 placeholder-muted-foreground"
              rows={1}
            />

            {/* Send Button */}
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim() && !selectedImage}
              size="sm"
              className="shrink-0"
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
}