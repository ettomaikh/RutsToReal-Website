import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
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

export async function fetchInquiriesForAdmin(): Promise<StoredInquiry[]> {
  try {
    const q = query(collection(db, COLLECTION), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      const rawTs = data.createdAt as { toDate?: () => Date } | undefined;
      const createdAtLabel = rawTs?.toDate
        ? rawTs.toDate().toLocaleDateString('en-CA', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })
        : 'Recent';
      return {
        id: d.id,
        fullName: typeof data.fullName === 'string' ? data.fullName : '',
        email: typeof data.email === 'string' ? data.email : '',
        inquiryType: typeof data.inquiryType === 'string' ? data.inquiryType : '',
        message: typeof data.message === 'string' ? data.message : '',
        privacyAccepted: Boolean(data.privacyAccepted),
        status:
          data.status === 'reviewed' || data.status === 'responded'
            ? data.status
            : 'new',
        createdAtLabel,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: 'new' | 'reviewed' | 'responded'
): Promise<void> {
  try {
    await updateDoc(doc(db, COLLECTION, inquiryId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${COLLECTION}/${inquiryId}`);
  }
}
