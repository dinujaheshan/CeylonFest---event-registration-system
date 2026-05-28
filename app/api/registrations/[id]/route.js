import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';

export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const registration = await Registration.findByIdAndDelete(id);
    if (!registration) {
      return NextResponse.json({ success: false, error: 'Registration not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
