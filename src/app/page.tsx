"use client";

import Link from 'next/link';
import { Button } from '@/components/UI';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4">
      <div className="text-center max-w-2xl animate-fade-in">
        <h1 className="text-6xl font-extrabold mb-6 tracking-tight">
          Modern Auth <span className="text-gradient">Simplified.</span>
        </h1>
        <p className="text-xl text-slate-500 mb-10 leading-relaxed">
          The ultimate boilerplate for secure, scalable authentication.
          Built with NestJS and Next.js, powered by Bun.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login">
            <Button className="w-full sm:w-auto">Get Started</Button>
          </Link>
          <Link href="/register">
            <Button variant="outline" className="w-full sm:w-auto">Create Account</Button>
          </Link>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        <FeatureCard
          title="Secure by Design"
          desc="JWT based authentication with best practices for handling tokens."
        />
        <FeatureCard
          title="Blazing Fast"
          desc="Optimized with Bun for incredible performance and developer experience."
        />
        <FeatureCard
          title="Premium Design"
          desc="Beautiful UI with dark mode support and smooth animations."
        />
      </div>
    </div>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
