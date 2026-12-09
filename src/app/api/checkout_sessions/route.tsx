import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '../../../lib/stripe';

export async function POST(request: Request) {
  try {
    const headersList = await headers();
    const origin = headersList.get('origin');
    
    const formData = await request.formData();
    const priceId = formData.get('priceId') as string;

    // Only the Managed plans are sold here. Agent (pay-per-use) checkout goes
    // through the API's POST /billing/checkout, which links it to a company.
    const allowedPrices = [
      'price_1UkhLqABaZbvY9eVXKS4PPd4', // Managed, EUR 79 / month
      'price_1UkhLqABaZbvY9eVEVKPYkcv', // Managed, EUR 790 / year
    ];
    if (!allowedPrices.includes(priceId)) {
      return NextResponse.json({ error: 'Unknown plan' }, { status: 400 });
    }

    // Create Checkout Sessions from body params
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          // Use the dynamic price ID from the request
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pricing`,
      automatic_tax: { enabled: true },
    });

    if (session.url) {
      return NextResponse.redirect(session.url, 303);
    } else {
      throw new Error('Session URL is null');
    }
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
    const statusCode = err instanceof Error && 'statusCode' in err ? (err.statusCode as number || 500) : 500;

    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
}
