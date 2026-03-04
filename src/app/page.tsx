'use client';

import { useEffect, useState } from 'react';
import { supabase, isDemoMode } from '@/lib/supabase';
import Auth from '@/components/Auth';
import ReferenceManager from '@/components/ReferenceManager';
import QuestionnaireUpload from '@/components/QuestionnaireUpload';

export default function Home() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [demoLoggedIn, setDemoLoggedIn] = useState(false);

  useEffect(() => {
    if (isDemoMode) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const isLoggedIn = isDemoMode ? demoLoggedIn : !!session;
  const userEmail = isDemoMode ? 'demo@securepay.io' : session?.user?.email;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full blur-[128px] -z-10"></div>
      <div className="absolute bottom-0 -right-4 w-72 h-72 bg-purple-500/20 rounded-full blur-[128px] -z-10"></div>

      {!isLoggedIn ? (
        <div className="flex flex-col items-center space-y-8 max-w-4xl text-center">
          <div className="space-y-4">
            <h1 className="text-6xl font-black tracking-tight text-gradient">
              SecurePay <span className="text-white">Questionnaire AI</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Automate your security reviews and compliance audits with RAG-powered intelligence grounded in your own reference data.
            </p>
          </div>
          {isDemoMode ? (
            <div className="space-y-4 w-full max-w-md">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-sm text-amber-300">
                <strong>Demo Mode:</strong> Supabase credentials not configured. Click below to explore the dashboard with mock data.
              </div>
              <button
                onClick={() => setDemoLoggedIn(true)}
                className="w-full premium-gradient py-3 rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform active:scale-95"
              >
                Enter Demo Dashboard →
              </button>
            </div>
          ) : (
            <Auth />
          )}
        </div>
      ) : (
        <div className="w-full max-w-7xl animate-fade-in-up">
          <header className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-4xl font-bold text-gradient">SecurePay Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {userEmail}</p>
            </div>
            <button
              onClick={() => isDemoMode ? setDemoLoggedIn(false) : supabase.auth.signOut()}
              className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-colors border border-white/10"
            >
              Sign Out
            </button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-3 space-y-6">
              <QuestionnaireUpload />
            </div>

            <div className="space-y-6">
              <ReferenceManager />
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-4">Stats</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Total Answered</p>
                    <p className="text-2xl font-black">0 / 0</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Avg Confidence</p>
                    <p className="text-2xl font-black">--%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
