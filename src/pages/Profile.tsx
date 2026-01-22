import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Package, User, Settings, LogOut } from 'lucide-react';
export function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', {
        state: {
          from: {
            pathname: '/profile'
          }
        }
      });
    }
  }, [isAuthenticated, navigate]);
  if (!isAuthenticated || !user) {
    return null;
  }
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <div className="p-6 bg-gray-50 rounded-3xl mb-6 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-blue-600">
              {user.name.
              split(' ').
              map((n) => n[0]).
              join('')}
            </div>
            <h2 className="font-medium text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-500">Member since 2023</p>
          </div>

          <nav className="space-y-1">
            <button className="w-full flex items-center px-6 py-4 bg-blue-50 text-blue-600 rounded-2xl font-medium transition-colors">
              <User className="w-5 h-5 mr-3" />
              Profile
            </button>
            <button className="w-full flex items-center px-6 py-4 text-gray-600 hover:bg-gray-50 rounded-2xl font-medium transition-colors">
              <Package className="w-5 h-5 mr-3" />
              Orders
            </button>
            <button className="w-full flex items-center px-6 py-4 text-gray-600 hover:bg-gray-50 rounded-2xl font-medium transition-colors">
              <Settings className="w-5 h-5 mr-3" />
              Settings
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-6 py-4 text-red-500 hover:bg-red-50 rounded-2xl font-medium transition-colors">

              <LogOut className="w-5 h-5 mr-3" />
              Sign Out
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-8">
          <div className="bg-white border border-gray-100 rounded-3xl p-8">
            <h3 className="text-xl font-medium text-gray-900 mb-6">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-500 mb-1">
                  Full Name
                </label>
                <div className="text-gray-900 font-medium">{user.name}</div>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">
                  Email
                </label>
                <div className="text-gray-900 font-medium">{user.email}</div>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">
                  Phone
                </label>
                <div className="text-gray-900 font-medium">
                  +1 (555) 123-4567
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">
                  Location
                </label>
                <div className="text-gray-900 font-medium">
                  San Francisco, CA
                </div>
              </div>
            </div>
            <Button variant="outline" className="mt-8">
              Edit Profile
            </Button>
          </div>

          <div className="bg-white border border-gray-100 rounded-3xl p-8">
            <h3 className="text-xl font-medium text-gray-900 mb-6">
              Recent Orders
            </h3>
            <div className="space-y-4">
              {[1, 2].map((order) =>
              <div
                key={order}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">

                  <div>
                    <div className="font-medium text-gray-900">
                      Order #2024-{order}849
                    </div>
                    <div className="text-sm text-gray-500">
                      Placed on Jan {order + 10}, 2024
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900">$349.00</div>
                    <div className="text-sm text-green-600 font-medium">
                      Delivered
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

}