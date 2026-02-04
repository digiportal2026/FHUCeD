import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Users, MapPin, Calendar, Award } from 'lucide-react';

const About = () => {
  return (
    <div data-testid="about-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">Our Story</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">About FHUCeD</h1>
            <p className="text-lg text-secondary-foreground/80">
              The improbable tale of how four friends, one pub, and a particularly good 
              vindaloo gave birth to Britain's most deliciously unconventional appreciation society.
            </p>
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">The Hampshire Connection</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  It was a grey Sunday in November 2019. The Crown Inn, Wickham — a 
                  14th-century coaching inn that had seen centuries of travellers.
                </p>
                <p>
                  Gerald Whitmore, Priya Sharma-Collins, and Robert Tanner had gathered 
                  for Sunday lunch. Bob had brought bottles from his latest pressing — 
                  a particularly successful Kingston Black.
                </p>
                <p>
                  "I ordered the lamb rogan josh," Gerry recalls. "Bob insisted I try it 
                  with his cider. That first sip, that first bite — it was like discovering 
                  a door you'd walked past a thousand times but never opened."
                </p>
                <p>
                  Three hours later, the Five Hides Union of Cider Drinkers was founded.
                </p>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1656759399138-e125641cc42d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwdG9hc3RpbmclMjBjaWRlciUyMHB1YnxlbnwwfHx8fDE3NzAyMDk5NDZ8MA&ixlib=rb-4.1.0&q=85" alt="Friends in a pub" className="rounded-lg shadow-warm-lg" />
              <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-lg shadow-warm border border-border">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-bold text-foreground text-sm">The Crown Inn</p>
                    <p className="text-xs text-muted-foreground">Where it all began</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">234</p>
              <p className="text-sm text-muted-foreground">Active Members</p>
            </div>
            <div className="text-center">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">6</p>
              <p className="text-sm text-muted-foreground">Years Running</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">47</p>
              <p className="text-sm text-muted-foreground">Tasting Events</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">5</p>
              <p className="text-sm text-muted-foreground">Regional Chapters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">The Founding Members</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Four individuals united by a love of proper cider, good curry, and many hours of "research".
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <FounderCard name='Gerald "Gerry" Whitmore' role="Founding Chairman" bio="A retired solicitor from Winchester with a passion for heritage apple varieties. His first taste of curry in Southampton, 1973, created a parallel obsession." fact="Has visited over 200 curry houses across the UK" />
            <FounderCard name="Priya Sharma-Collins" role="Vice Chair & Curry Correspondent" bio="Born in Leeds to Gujarati parents, Priya grew up with her grandmother's cooking before marrying a Hampshire farmer." fact="Can identify 47 regional curry styles blindfolded" />
            <FounderCard name='Robert "Bob" Tanner' role="Orchard Liaison" bio="A third-generation cider maker from Bishop's Waltham. His family has produced cider since 1892." fact="His orchard contains 23 heritage apple varieties" />
            <FounderCard name="Margaret Chen" role="Secretary & Events Coordinator" bio="Former food writer for the Hampshire Chronicle. She joined after writing a sceptical article about FHUCeD's claims." fact='Authored "The Hampshire Curry Map" guide' />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From a chance discovery to a UK-wide appreciation society.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MilestoneCard year="2019" title="The Crown Inn Revelation" desc="Three friends discover cider and curry pairing magic over Sunday lunch in Wickham." />
            <MilestoneCard year="2020" title="First Official Tasting" desc="FHUCeD holds its first formal tasting event — outdoors, socially distanced." />
            <MilestoneCard year="2021" title="The Pairing Principles" desc="After systematic research, the Union codifies its four pairing principles." />
            <MilestoneCard year="2022" title="Hampshire Curry Trail" desc="FHUCeD partners with local curry houses to create the Hampshire Curry Trail." />
            <MilestoneCard year="2023" title="BBC Radio Solent Feature" desc="Media attention with a feature on local radio. Membership doubles." />
            <MilestoneCard year="2024" title="First Annual Festival" desc="Inaugural FHUCeD Festival in Wickham Square. 400 attendees." />
            <MilestoneCard year="2025" title="UK-Wide Recognition" desc="Membership passes 200. Regional chapters forming across the UK." />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-secondary-foreground/80 text-lg mb-8">
            To celebrate, preserve, and promote the traditional cider-making heritage of 
            Britain while exploring its remarkable affinity with Indian culinary traditions.
          </p>
          <div className="inline-block bg-white/10 rounded-lg px-6 py-4">
            <p className="text-white font-serif italic text-xl">"In cider and curry, we trust"</p>
            <p className="text-secondary-foreground/60 text-sm mt-2">— The FHUCeD Motto</p>
          </div>
        </div>
      </section>

      {/* Somerset Connection */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/30 rounded-2xl p-8 md:p-12">
            <h3 className="text-xl font-bold text-foreground mb-4">The Somerset Appreciation</h3>
            <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
              <p>
                While FHUCeD was founded in Hampshire, we hold a deep appreciation for 
                Somerset — the spiritual home of English cider. Many varieties we champion 
                were discovered in Somerset orchards.
              </p>
              <p>
                Members regularly make pilgrimages to Somerset farms, attending Wassails 
                and visiting the National Cider Collection. Hampshire may be home, but 
                Somerset is heritage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const FounderCard = ({ name, role, bio, fact }) => (
  <Card className="bg-card hover:shadow-warm transition-shadow">
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold text-primary">{name.charAt(0)}</span>
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">{name}</h3>
          <Badge variant="secondary" className="mt-1 mb-3">{role}</Badge>
          <p className="text-sm text-muted-foreground mb-3">{bio}</p>
          <p className="text-xs text-primary italic">Fun fact: {fact}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const MilestoneCard = ({ year, title, desc }) => (
  <Card data-testid={`milestone-${year}`} className="bg-card">
    <CardContent className="p-6">
      <Badge className="mb-3">{year}</Badge>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </CardContent>
  </Card>
);

export default About;
