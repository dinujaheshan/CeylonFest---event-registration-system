import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';

export async function GET() {
  try {
    await dbConnect();
    const registrations = await Registration.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: registrations });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const registration = await Registration.create(body);
    return NextResponse.json({ success: true, data: registration }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
