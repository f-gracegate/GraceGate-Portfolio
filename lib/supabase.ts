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

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

/**
 * Saves a service request submission.
 * Falls back to localStorage if Supabase is not configured yet.
 */
export async function saveServiceRequest(request: ServiceRequest): Promise<{ success: boolean; data?: any; error?: string; isLocalFallback: boolean }> {
  const payload = {
    ...request,
    id: request.id || Math.random().toString(36).substring(2, 11),
    created_at: new Date().toISOString(),
  };

  const supabase = await getSupabase();
  if (supabase) {
    try {
      // Insert only: visitors are not allowed to read submissions back.
      const { error } = await supabase
        .from('service_requests')
        .insert([payload]);

      if (error) {
        console.error('Supabase save failed:', error);
        return { 
          success: false, 
          error: 'There was an error submitting your request. Please try again later.', 
          isLocalFallback: false 
        };
      }

      return { success: true, data: payload, isLocalFallback: false };
    } catch (err: any) {
      console.error('Unhandled Supabase error:', err);
      return { 
          success: false, 
          error: 'There was an error submitting your request. Please try again later.', 
          isLocalFallback: false 
      };
    }
  } else {
    // Elegant local fallback
    addRequestToLocalStorage(payload);
    return { success: true, data: payload, isLocalFallback: true };
  }
}

/**
 * Saves a general contact message submission.
 * Falls back to localStorage if Supabase is not configured.
 */
export async function saveContactMessage(message: ContactMessage): Promise<{ success: boolean; data?: any; error?: string; isLocalFallback: boolean }> {
  const payload = {
    ...message,
    id: message.id || Math.random().toString(36).substring(2, 11),
    created_at: new Date().toISOString(),
  };

  const supabase = await getSupabase();
  if (supabase) {
    try {
      // Insert only: visitors are not allowed to read submissions back.
      const { error } = await supabase
        .from('contact_messages')
        .insert([payload]);

      if (error) {
        console.error('Supabase contact save failed:', error);
        return { 
          success: false, 
          error: 'There was an error submitting your request. Please try again later.', 
          isLocalFallback: false 
        };
      }

      return { success: true, data: payload, isLocalFallback: false };
    } catch (err: any) {
      console.error('Unhandled Supabase error:', err);
      return { 
          success: false, 
          error: 'There was an error submitting your request. Please try again later.', 
          isLocalFallback: false 
      };
    }
  } else {
    addMessageToLocalStorage(payload);
    return { success: true, data: payload, isLocalFallback: true };
  }
}

// Helper methods for localStorage
function addRequestToLocalStorage(request: any) {
  try {
    const existing = localStorage.getItem('gracegate_service_requests');
    const requests = existing ? JSON.parse(existing) : [];
    requests.unshift(request);
    localStorage.setItem('gracegate_service_requests', JSON.stringify(requests));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

function addMessageToLocalStorage(message: any) {
  try {
    const existing = localStorage.getItem('gracegate_contact_messages');
    const messages = existing ? JSON.parse(existing) : [];
    messages.unshift(message);
    localStorage.setItem('gracegate_contact_messages', JSON.stringify(messages));
  } catch (e) {
    console.error('Failed to save contact message to localStorage:', e);
  }
}

export function getLocalRecords() {
  try {
    const requestsStr = localStorage.getItem('gracegate_service_requests');
    const messagesStr = localStorage.getItem('gracegate_contact_messages');
    return {
      requests: requestsStr ? JSON.parse(requestsStr) : [],
      messages: messagesStr ? JSON.parse(messagesStr) : []
    };
  } catch (e) {
    return { requests: [], messages: [] };
  }
}
