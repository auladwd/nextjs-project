/**
 * Create Payment Intent API Route
 * Creates a Stripe payment intent for processing payments
 * Server-side only - uses STRIPE_SECRET_KEY
 */

import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  try {
    const { amount, currency = 'bdt' } = await request.json();

    if (!amount || amount <= 0) {
      return Response.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    // Create payment intent
    // Note: For BDT, you might need to use a different payment method
    // For testing, we'll use 'card' payment method
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to smallest currency unit (paisa for BDT)
      currency: 'usd', // Stripe doesn't support BDT in test mode, using USD for demo
      payment_method_types: ['card'],
      metadata: {
        original_currency: currency,
        original_amount: amount.toString(),
      },
    });

    return Response.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    return Response.json(
      { error: error.message || 'Failed to create payment intent' },
      { status: 500 }
    );
  }
}

