import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Message sent successfully! We\'ll be in touch soon.');
    
    // Reset form after delay
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['The Old Pressing House', 'Mill Lane, Wickham', 'Hampshire, SO32 2PF'],
      note: 'By appointment only',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['enquiries@fhuced.org.uk', 'membership@fhuced.org.uk'],
      note: 'We respond within 48 hours',
    },
    {
      icon: Phone,
      title: 'Telephone',
      details: ['01329 834 271'],
      note: 'Mon-Fri, 10am-4pm',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday', '10:00 AM - 4:00 PM'],
      note: 'Closed bank holidays',
    },
  ];

  const faqItems = [
    {
      q: 'How do I become a member?',
      a: 'Membership is by invitation or referral from an existing member. Contact us to express your interest and we\'ll arrange for you to attend a tasting event as a guest.',
    },
    {
      q: 'Do you host events outside Hampshire?',
      a: 'Yes! We have regional chapters forming in Somerset, Devon, and the West Midlands. We also host an annual festival and occasional tours to notable cider regions.',
    },
    {
      q: 'I\'m a cider maker / curry house owner — can we collaborate?',
      a: 'We love working with local producers and restaurants. Send us details of your products or menu and we\'ll be in touch about potential collaborations.',
    },
    {
      q: 'Is there a membership fee?',
      a: 'Annual membership is £35, which covers access to all tasting events, our quarterly newsletter, and a vote at the AGM. Initial membership includes a welcome pack with tasting notes.',
    },
  ];

  return (
    <div data-testid="contact-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              Get in Touch
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-secondary-foreground/80">
              Whether you're interested in membership, have a question about cider-curry 
              pairings, or simply want to share your own discoveries, we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-xl font-bold text-foreground mb-6">Contact Information</h2>
              {contactInfo.map((item, index) => (
                <Card key={index} className="bg-card">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                        {item.details.map((detail, i) => (
                          <p key={i} className="text-sm text-muted-foreground">{detail}</p>
                        ))}
                        <p className="text-xs text-primary mt-1">{item.note}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card">
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-xl font-bold text-foreground mb-6">Send a Message</h2>
                  
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        Thank you for getting in touch. We'll respond within 48 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} data-testid="contact-form" className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Your Name</Label>
                          <Input
                            id="name"
                            name="name"
                            data-testid="input-name"
                            placeholder="John Smith"
                            value={formData.name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            data-testid="input-email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          name="subject"
                          data-testid="input-subject"
                          placeholder="Membership enquiry, Event question, etc."
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          data-testid="input-message"
                          placeholder="Tell us about your interest in FHUCeD, ask a question, or share your favourite cider-curry pairing..."
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        data-testid="submit-btn"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto rounded-full"
                      >
                        {isSubmitting ? (
                          <>Sending...</>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Quick answers to common queries about FHUCeD.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqItems.map((item, index) => (
              <Card key={index} data-testid={`faq-${index}`} className="bg-card">
                <CardContent className="p-6">
                  <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Find Us in Hampshire</h3>
            <p className="text-secondary-foreground/80 mb-4">
              The Old Pressing House, Mill Lane, Wickham, Hampshire SO32 2PF
            </p>
            <p className="text-secondary-foreground/60 text-sm">
              Located in the heart of the Meon Valley, approximately 10 miles from Winchester 
              and Southampton. Parking available. Nearest station: Botley (4 miles).
            </p>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Ready to Join the Union?
          </h2>
          <p className="text-muted-foreground mb-6">
            The best way to experience FHUCeD is to attend one of our tasting events as a guest. 
            Get in touch and we'll invite you to the next gathering.
          </p>
          <p className="text-sm text-muted-foreground italic">
            "The tannins of membership are well worth the initial investment"
            <br />
            <span className="text-xs">— Every FHUCeD member, eventually</span>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
