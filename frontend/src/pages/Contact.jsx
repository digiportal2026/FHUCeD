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
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Message sent successfully! We'll be in touch soon.");
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const faqItems = [
    { q: 'How do I become a member?', a: "Membership is by invitation or referral. Contact us to express interest and we'll arrange a guest visit." },
    { q: 'Do you host events outside Hampshire?', a: "Yes! We have regional chapters forming in Somerset, Devon, and the West Midlands." },
    { q: 'Can we collaborate?', a: "We love working with local producers and restaurants. Send us details of your products or menu." },
    { q: 'Is there a membership fee?', a: "Annual membership is £35, covering all tasting events, newsletter, and AGM vote." },
  ];

  return (
    <div data-testid="contact-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">Get in Touch</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Contact Us</h1>
            <p className="text-lg text-secondary-foreground/80">
              Whether you're interested in membership, have a question, or want to share 
              your discoveries, we'd love to hear from you.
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
              <Card className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10"><MapPin className="w-5 h-5 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">Visit Us</h3>
                      <p className="text-sm text-muted-foreground">The Old Pressing House</p>
                      <p className="text-sm text-muted-foreground">Mill Lane, Wickham</p>
                      <p className="text-sm text-muted-foreground">Hampshire, SO32 2PF</p>
                      <p className="text-xs text-primary mt-1">By appointment only</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10"><Mail className="w-5 h-5 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">Email</h3>
                      <p className="text-sm text-muted-foreground">enquiries@fhuced.org.uk</p>
                      <p className="text-sm text-muted-foreground">membership@fhuced.org.uk</p>
                      <p className="text-xs text-primary mt-1">We respond within 48 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10"><Phone className="w-5 h-5 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">Telephone</h3>
                      <p className="text-sm text-muted-foreground">01329 834 271</p>
                      <p className="text-xs text-primary mt-1">Mon-Fri, 10am-4pm</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10"><Clock className="w-5 h-5 text-primary" /></div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">Office Hours</h3>
                      <p className="text-sm text-muted-foreground">Monday - Friday</p>
                      <p className="text-sm text-muted-foreground">10:00 AM - 4:00 PM</p>
                      <p className="text-xs text-primary mt-1">Closed bank holidays</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
                      <p className="text-muted-foreground">Thank you for getting in touch.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} data-testid="contact-form" className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Your Name</Label>
                          <Input id="name" name="name" data-testid="input-name" placeholder="John Smith" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" name="email" type="email" data-testid="input-email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" name="subject" data-testid="input-subject" placeholder="Membership enquiry, Event question, etc." value={formData.subject} onChange={handleChange} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" name="message" data-testid="input-message" placeholder="Tell us about your interest in FHUCeD..." rows={6} value={formData.message} onChange={handleChange} required />
                      </div>
                      <Button type="submit" data-testid="submit-btn" disabled={isSubmitting} className="w-full sm:w-auto rounded-full">
                        {isSubmitting ? 'Sending...' : <><Send className="w-4 h-4 mr-2" />Send Message</>}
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
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Quick answers to common queries about FHUCeD.</p>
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
              Located in the heart of the Meon Valley. Nearest station: Botley (4 miles).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
