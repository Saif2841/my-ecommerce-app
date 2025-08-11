// src/app/admin/layout.tsx
import React from 'react';
import Link from 'next/link';
import AuthButton from '@/components/AuthButton'; // We can reuse our AuthButton

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <Link href="/admin/dashboard" className="block p-2 rounded hover:bg-gray-700">
            Dashboard
          </Link>
          <Link href="/admin/products" className="block p-2 rounded hover:bg-gray-700">
            Products
          </Link>
          <Link href="/admin/orders" className="block p-2 rounded hover:bg-gray-700">
            Orders
          </Link>
          <Link href="/admin/users" className="block p-2 rounded hover:bg-gray-700">
            Customers
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <Link href="/" className="block text-center text-sm p-2 rounded hover:bg-gray-700">
            Back to Shop
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-end items-center">
          {/* We can place user info or quick actions here */}
          <AuthButton />
        </header>
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
