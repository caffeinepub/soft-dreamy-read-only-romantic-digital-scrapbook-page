import GlassCard from './GlassCard';

export default function StationeryLetter() {
  return (
    <div className="w-full">
      <GlassCard className="stationery-paper p-8 sm:p-12 md:p-16 space-y-8">
        <div className="space-y-6 text-foreground font-bold">
          <p className="text-base sm:text-lg leading-relaxed">
            <span className="fairy-cursive text-2xl sm:text-3xl font-bold text-blue-900">My Dearest Gullooo,</span>
          </p>
          
          <p className="text-base sm:text-lg leading-relaxed indent-8">
            From the moment you came into my life, everything changed. Meri black and white life, it became colourful yk.. tabse leke aaj tak, I keep falling for you a little more upon every sight of youu and I assure you that aage bhi yehi chalega.. You are my best friend, my co-anchor, my support system, my life, my entire world. The way you care for me, the way you make me feel loved, the way you shower your love on me, it gives me butterflies.. you are and will always remain close to my mind, my heart and my soul.. vese bolna toh boht kuch he but I'm short of space here sooo. Thank you for being you—for your kindness, your laughter, your patience, and your endless love. I am so grateful for every moment we share together. Happy Valentine's Day, my love. Here's to many more beautiful memories together. I lovee you soo very muchh!!!
          </p>
        </div>
        
        <div className="text-right pt-8">
          <p className="fairy-cursive-small text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900">
            Forever yours, Your favourite person &lt;3!
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
