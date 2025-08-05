import Link from "next/link";


export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen flex">
      <nav className="w-64 bg-gray-800 text-white p-4">
        <ul>
          <li>
            <Link href="/dashboard" className="block py-2 px-4 hover:bg-gray-700">
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/dashboard/settings" className="block py-2 px-4 hover:bg-gray-700">
              Settings
            </Link>
          </li>
        </ul>
      </nav>
      <div className="flex-1 p-4">{children}</div>
    </div>
  );
}
