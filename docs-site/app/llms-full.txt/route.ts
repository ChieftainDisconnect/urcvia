// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { docsLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  return new Response(await docsLlms.full());
}
