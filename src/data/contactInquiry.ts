export const budgetRanges = [
  'Under $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
  'Not sure yet',
] as const;

export const attachmentAccept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
export const attachmentMaxBytes = 10 * 1024 * 1024;

export function checkAttachment(file: File) {
  const extension = '.' + (file.name.split('.').pop() || '').toLowerCase();
  if (!attachmentAccept.split(',').includes(extension)) return 'Only PDF, DOC, DOCX, JPG or PNG files are allowed.';
  if (file.size > attachmentMaxBytes) return 'File must be 10 MB or smaller.';
  return null;
}
