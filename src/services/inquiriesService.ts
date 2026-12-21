import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export interface ContactInquiryInput {
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
  privacyAccepted: boolean;
}

export interface StoredInquiry extends ContactInquiryInput {
  id: string;
  status: 'new' | 'reviewed' | 'responded';
  createdAtLabel: string;
}

const COLLECTION = 'inquiries';

function generateInquiryId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `inq_${Date.now()}_${rand}`;
}

export interface EmailDispatchResult {
  ok: boolean;
  emailDelivered: boolean;
  recipient: string;
  reason?: string;
  error?: string;
}

export async function submitContactInquiry(input: ContactInquiryInput): Promise<string> {
  const id = generateInquiryId();
  const cleanFullName = input.fullName.trim().slice(0, 120);
  const cleanEmail = input.email.trim().slice(0, 160);
  const cleanInquiryType = input.inquiryType;
  const cleanMessage = input.message.trim().slice(0, 3000);

  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from('inquiries').insert({
        id,
        full_name: cleanFullName,
        email: cleanEmail,
        inquiry_type: cleanInquiryType,
        message: cleanMessage,
        privacy_accepted: true,
        status: 'new',
      });
      if (error) {
        console.warn('Supabase inquiry insert skipped; server fallback will handle it:', error.code);
      }
    } catch {
      console.warn('Supabase inquiry insert unreachable; server fallback will handle it.');
    }
    return id;
  }

  const ref = doc(db, COLLECTION, id);

  const payload = {
    fullName: cleanFullName,
    email: cleanEmail,
    inquiryType: cleanInquiryType,
    message: cleanMessage,
    privacyAccepted: true as const,
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${COLLECTION}/${id}`);
  }
}

export async function sendContactEmailNotification(
  input: ContactInquiryInput & { inquiryId?: string }
): Promise<EmailDispatchResult> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: input.fullName.trim().slice(0, 120),
        email: input.email.trim().slice(0, 160),
        inquiryType: input.inquiryType,
        message: input.message.trim().slice(0, 3000),
        privacyAccepted: input.privacyAccepted,
        inquiryId: input.inquiryId,
      }),
    });

    const data = (await response.json()) as Partial<EmailDispatchResult>;
    return {
      ok: Boolean(data.ok) && response.ok,
      emailDelivered: Boolean(data.emailDelivered),
      recipient: typeof data.recipient === 'string' ? data.recipient : 'contact@rutstoreal.com',
      reason: typeof data.reason === 'string' ? data.reason : undefined,
      error: typeof data.error === 'string' ? data.error : undefined,
    };
  } catch {
    return {
      ok: false,
      emailDelivered: false,
      recipient: 'contact@rutstoreal.com',
      error: 'Network error contacting mail dispatch route.',
    };
  }
}

export async function fetchInquiriesForAdmin(
  sessionToken: string
): Promise<StoredInquiry[]> {
  const res = await fetch('/api/admin/inquiries', {
    headers: { Authorization: `Bearer ${sessionToken}` },
  });
  const data = (await res.json()) as {
    ok?: boolean;
    inquiries?: Record<string, unknown>[];
    error?: string;
  };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Unable to load contact inquiries.');
  }
  return (data.inquiries ?? []).map((item) => ({
    id: typeof item.id === 'string' ? item.id : '',
    fullName: typeof item.fullName === 'string' ? item.fullName : '',
    email: typeof item.email === 'string' ? item.email : '',
    inquiryType: typeof item.inquiryType === 'string' ? item.inquiryType : '',
    message: typeof item.message === 'string' ? item.message : '',
    privacyAccepted: Boolean(item.privacyAccepted),
    status:
      item.status === 'reviewed' || item.status === 'responded'
        ? item.status
        : 'new',
    createdAtLabel:
      typeof item.createdAtLabel === 'string' ? item.createdAtLabel : 'Recent',
  }));
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: 'new' | 'reviewed' | 'responded',
  sessionToken: string
): Promise<void> {
  const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(inquiryId)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${sessionToken}`,
    },
    body: JSON.stringify({ status }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Unable to update inquiry status.');
  }
}

