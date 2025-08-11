// src/app/api/login/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Our mock user database
    const users = [
      { id: '1', name: 'J Smith', email: 'saif@gmail.com', password: 'saif', role: 'customer' },
      { id: '2', name: 'Admin User', email: 'admin@admin.com', password: 'admin', role: 'admin' },
    ];

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Login successful! Return the user's role.
      return NextResponse.json({ role: user.role });
    } else {
      // Login failed.
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
  } catch (error) {
    // Server error
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}
