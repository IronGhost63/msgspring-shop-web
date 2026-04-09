import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import API from "@/app/api";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const credential = await request.json();
  const apiResponse = await API.login(credential.email, credential.password);

  cookieStore.set('accessToken', apiResponse.accessToken, {
    expires: new Date(apiResponse.accessExpire),
    httpOnly: true,
    secure: (process.env.NODE_ENV === 'production'),
  });

  return NextResponse.json(apiResponse)
}
