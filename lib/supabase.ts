'use client';

import type { SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// The Supabase library is only downloaded when a form is submitted,
// so it doesn't slow down the first page load.
let client: Promise<SupabaseClient | null> | null = null;
export function getSupabase(): Promise<SupabaseClient | null> {
  if (!supabaseUrl || !supabaseAnonKey) return Promise.resolve(null);
  client ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(supabaseUrl, supabaseAnonKey));
  return client;
}

export interface ServiceRequest {
  id?: string;
  name: string;
  email: string;
  service_type: string;
  message: string;
  budget?: string;
  timeline?: string;
  created_at?: string;
}

/**
 * Saves a service request submission.
 * Falls back to localStorage if Supabase is not configured yet.
 */
export async function saveServiceRequest(request: ServiceRequest): Promise<{ success: boolean; data?: ServiceRequest; error?: string; isLocalFallback: boolean }> {
  // The id column has no database default, so we generate one; created_at is
  // left to the database's own default(now()) rather than trusting the client clock.
  const id = request.id || (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).substring(2, 11));
  const record: ServiceRequest = { ...request, id };

  const supabase = await getSupabase();
  if (supabase) {
    try {
      // Insert only: visitors are not allowed to read submissions back.
      const { error } = await supabase
        .from('service_requests')
        .insert([record]);

      if (error) {
        console.error('Supabase save failed:', error);
        return {
          success: false,
          error: 'There was an error submitting your request. Please try again later.',
          isLocalFallback: false
        };
      }

      return { success: true, data: record, isLocalFallback: false };
    } catch (err: unknown) {
      console.error('Unhandled Supabase error:', err);
      return {
          success: false,
          error: 'There was an error submitting your request. Please try again later.',
          isLocalFallback: false
      };
    }
  } else {
    // Local fallback: keep a client timestamp here only, for display.
    addRequestToLocalStorage({ ...record, created_at: new Date().toISOString() });
    return { success: true, data: record, isLocalFallback: true };
  }
}

// Helper methods for localStorage
function addRequestToLocalStorage(request: ServiceRequest) {
  try {
    const existing = localStorage.getItem('gracegate_service_requests');
    const requests = existing ? JSON.parse(existing) : [];
    requests.unshift(request);
    localStorage.setItem('gracegate_service_requests', JSON.stringify(requests));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export interface Subscriber {
  id?: string;
  email: string;
  name?: string;
  source?: string;
  created_at?: string;
}

/**
 * Saves an email sign-up (e.g. the security-checklist lead magnet).
 * Insert-only, mirroring saveServiceRequest; falls back to localStorage when
 * Supabase isn't configured so the download still proceeds.
 */
export async function saveSubscriber(sub: Subscriber): Promise<{ success: boolean; isLocalFallback: boolean }> {
  const id = sub.id || (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).substring(2, 11));
  const record: Subscriber = { source: 'security-checklist', ...sub, id };

  const supabase = await getSupabase();
  if (supabase) {
    try {
      const { error } = await supabase.from('subscribers').insert([record]);
      if (error) {
        console.error('Supabase subscribe failed:', error);
        return { success: false, isLocalFallback: false };
      }
      return { success: true, isLocalFallback: false };
    } catch (err) {
      console.error('Unhandled subscribe error:', err);
      return { success: false, isLocalFallback: false };
    }
  }
  try {
    const existing = localStorage.getItem('gracegate_subscribers');
    const list = existing ? JSON.parse(existing) : [];
    list.unshift({ ...record, created_at: new Date().toISOString() });
    localStorage.setItem('gracegate_subscribers', JSON.stringify(list));
  } catch (e) {
    console.error('Failed to save subscriber locally:', e);
  }
  return { success: true, isLocalFallback: true };
}
