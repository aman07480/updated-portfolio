"use client";

import { useEffect, useRef, useState } from 'react';
import { skills } from '@/lib/data';
import { Progress } from '@/components/ui/progress';

const SkillBar = ({ name, level }: { name: string; level: number }) => {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProgress(level);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      {
        threshold: 0.5,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [level]);

  return (
    <div ref={ref} className="w-full">
      <div className="mb-2 flex justify-between">
        <p className="font-medium text-foreground">{name}</p>
        <p className="text-sm font-medium text-accent">{progress > 0 ? `${level}%` : '0%'}</p>
      </div>
      <Progress value={progress} className="h-3 [&>div]:bg-accent" />
    </div>
  );
};


export default function SkillsSection() {
  return (
    <section id="skills" className="flex min-h-screen w-full items-center justify-center py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-4xl font-bold text-primary">Skills</h2>
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {skills.map((skill) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </div>
      </div>
    </section>
  );
}
