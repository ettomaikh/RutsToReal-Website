import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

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
  const ref = doc(db, COLLECTION, id);

  const payload = {
    fullName: input.fullName.trim().slice(0, 120),
    email: input.email.trim().slice(0, 160),
    inquiryType: input.inquiryType,
    message: input.message.trim().slice(0, 3000),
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

