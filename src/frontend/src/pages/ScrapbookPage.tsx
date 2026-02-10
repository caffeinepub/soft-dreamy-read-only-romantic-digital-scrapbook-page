import GlassCard from '../components/GlassCard';
import StationeryLetter from '../components/StationeryLetter';
import { Heart } from 'lucide-react';

export default function ScrapbookPage() {
  const loveReasons = [
    {
      title: 'Your beautiful smile',
      description: 'Your smile brightens my world and makes me blush every single timee!'
    },
    {
      title: 'Your kind heart',
      description: "The way you care for others even those who've hurt you, it's crazyy!"
    },
    {
      title: 'Your laughter',
      description: 'Your laughter is my favourite sound and I love to make you giggle (hahah)!'
    },
    {
      title: 'Your everything',
      description: 'Every single thing about you makes me fall more in love with you every single dayy!'
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header Section */}
        <header className="text-center space-y-8">
          <GlassCard className="py-12 px-6 sm:px-8">
            <h1 className="fairy-cursive text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary leading-tight">
              {" "}To my favorite person. Happy Valentine's Day, Gullooo!
            </h1>
          </GlassCard>
        </header>

        {/* Why I Love You Section */}
        <section className="space-y-8">
          <GlassCard className="py-6 px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary flex items-center justify-center gap-3">
              <Heart className="w-8 h-8 fill-current" />
              Why I Love You
              <Heart className="w-8 h-8 fill-current" />
            </h2>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {loveReasons.map((reason, index) => (
              <GlassCard key={index} className="p-6 sm:p-8 space-y-3 heart-accent">
                <h3 className="text-xl sm:text-2xl font-semibold text-primary">
                  {reason.title}
                </h3>
                <p className="text-base sm:text-lg text-foreground/90 leading-relaxed">
                  {reason.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Love Letter Section */}
        <section className="space-y-8">
          <GlassCard className="py-6 px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary flex items-center justify-center gap-3">
              <Heart className="w-8 h-8 fill-current" />
              The Love Letter
              <Heart className="w-8 h-8 fill-current" />
            </h2>
          </GlassCard>

          <StationeryLetter />
        </section>

        {/* Footer */}
        <footer className="text-center py-8">
          <GlassCard className="py-6 px-8 inline-block">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              Built with <Heart className="w-4 h-4 fill-current text-primary" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'scrapbook-app'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </GlassCard>
        </footer>
      </div>
    </div>
  );
}
