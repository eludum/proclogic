// app/api/checkout_sessions/route.js
import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '../../../lib/stripe';

export async function POST(request: Request) {
  try {
    const headersList = await headers();
    const origin = headersList.get('origin');
    
    // Get data from request body
    const body = await request.json();
    const { priceId } = body;
    
    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      );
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