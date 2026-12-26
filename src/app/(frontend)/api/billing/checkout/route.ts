import { usingWhop, requireWhop } from '@/server/billing/whop/settings';
import { createWhopCheckout } from '@/server/billing/whop/checkout';
import { supportedLocale } from '@/lib/localization';
import { NextRequest } from 'next/server';
import { requireUser } from '@/server/auth';
import { assertOrigin, boundedBody, HttpError } from '@/server/http';
import { billingErrorResponse, json } from '@/server/billing/http';
import { requirePaddle } from '@/server/billing/paddle/api';
import { createPaddleCheckout } from '@/server/billing/paddle/checkout';
export const runtime = 'nodejs';
export async function POST(request: NextRequest) {
 try {
  if(usingWhop())requireWhop();else requirePaddle();
  assertOrigin(request);
  const userId = await requireUser(request);
  const body = JSON.parse(new TextDecoder().decode(await boundedBody(request, 4096)));
  if (typeof body?.planCode !== 'string') throw new HttpError(400,'Choose a valid offer.','invalid_offer');
  const locale = supportedLocale(body.locale);
  if(usingWhop())return json(await createWhopCheckout(userId,body.planCode,'subscription',locale));
  return json(await createPaddleCheckout(userId,body.planCode,'subscription',locale));
 } catch(error) { return billingErrorResponse(error); }
}
