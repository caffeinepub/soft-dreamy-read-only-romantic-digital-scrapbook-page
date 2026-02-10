import { cn } from '@/lib/utils';

interface PolaroidPhotoProps {
  caption: string;
  index: number;
}

export default function PolaroidPhoto({ caption, index }: PolaroidPhotoProps) {
  const rotations = ['rotate-[-2deg]', 'rotate-[1deg]', 'rotate-[-1deg]', 'rotate-[2deg]'];
  
  return (
    <div className={cn('polaroid-frame rounded-lg', rotations[index % rotations.length])}>
      <div className="aspect-square bg-gradient-to-br from-primary/20 via-secondary/30 to-accent/20 rounded-sm flex items-center justify-center overflow-hidden">
        <div className="text-center p-6 space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary/40 to-accent/40 flex items-center justify-center">
            <span className="text-4xl">💕</span>
          </div>
          <p className="text-sm font-medium text-primary/70">
            {caption}
          </p>
        </div>
      </div>
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <p className="font-cursive text-sm text-foreground/60">{caption}</p>
      </div>
    </div>
  );
}
