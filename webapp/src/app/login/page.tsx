'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="max-w-md mx-auto py-16 text-center text-caramel-600">
      <div className="w-8 h-8 rounded-full border-2 border-caramel-500 border-t-transparent animate-spin mx-auto mb-3" />
      <p className="text-xs text-muted">Opening Profile Setup...</p>
    </div>
  );
}
