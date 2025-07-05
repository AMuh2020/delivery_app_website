import RestaurantQueryProvider from "@/components/providers/RestaurantQueryProvider";

export default function RestaurantRegisterPage() {
  return (
    <RestaurantQueryProvider>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Restaurant Registration
            </h1>
            <p className="text-gray-600">
              Coming soon! Contact us to register your restaurant.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <p className="text-gray-700 mb-4">
              To register your restaurant with Gbewa, please contact our team:
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>📧 Email: partner@gbewa.com</li>
              <li>📱 Phone: +234 XXX XXX XXXX</li>
              <li>🌐 Website: www.gbewa.com</li>
            </ul>
            
            <div className="mt-6 pt-4 border-t">
              <a
                href="/restaurant/login"
                className="text-primary hover:text-primary/80 font-medium"
              >
                ← Back to login
              </a>
            </div>
          </div>
        </div>
      </div>
    </RestaurantQueryProvider>
  );
}
