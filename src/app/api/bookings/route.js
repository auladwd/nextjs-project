/**
 * Bookings API Route
 * Handles CRUD operations for bookings
 * GET: Fetch bookings by user email
 * POST: Create a new booking
 */

import clientPromise from '@/lib/mongodb';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return Response.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const bookings = await db
      .collection('bookings')
      .find({ userEmail: email })
      .sort({ createdAt: -1 })
      .toArray();

    // Convert MongoDB ObjectId to string
    const formattedBookings = bookings.map((booking) => ({
      ...booking,
      _id: booking._id.toString(),
    }));

    return Response.json({
      success: true,
      bookings: formattedBookings,
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return Response.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const bookingData = await request.json();

    // Validate required fields
    const requiredFields = ['userEmail', 'serviceName', 'duration', 'location', 'totalCost'];
    for (const field of requiredFields) {
      if (!bookingData[field]) {
        return Response.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        );
      }
    }

    // Validate location object
    const locationFields = ['division', 'district', 'city', 'area', 'address'];
    for (const field of locationFields) {
      if (!bookingData.location[field]) {
        return Response.json(
          { success: false, error: `Location ${field} is required` },
          { status: 400 }
        );
      }
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    // Create booking document
    const booking = {
      userEmail: bookingData.userEmail,
      serviceName: bookingData.serviceName,
      duration: bookingData.duration,
      location: bookingData.location,
      totalCost: bookingData.totalCost,
      status: 'Pending', // Default status
      paymentIntentId: bookingData.paymentIntentId || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection('bookings').insertOne(booking);

    return Response.json({
      success: true,
      bookingId: result.insertedId.toString(),
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return Response.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

