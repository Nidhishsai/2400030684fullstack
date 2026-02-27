import { ArrowRight, CheckCircle, Shield, User, UserCog } from 'lucide-react';

/**
 * Authentication Flow Visualization Component
 * This component shows the complete authentication flow of the Educational Library
 * 
 * Flow:
 * 1. Landing Page → User chooses Login or Sign Up
 * 2. Login/Sign Up → Credentials validated
 * 3. Role Verification → Determines user type (Admin/Student/Educator)
 * 4. Role-based Redirect → Admin Dashboard or User Dashboard
 * 5. Logout → Returns to Landing Page
 */

export function AuthFlowDiagram() {
  const flowSteps = [
    {
      step: '1',
      title: 'Landing Page',
      description: 'User visits the platform',
      icon: <User className="w-6 h-6" />,
      color: 'blue'
    },
    {
      step: '2',
      title: 'Login / Sign Up',
      description: 'Email & password authentication',
      icon: <Shield className="w-6 h-6" />,
      color: 'purple'
    },
    {
      step: '3',
      title: 'Role Verification',
      description: 'System checks user role',
      icon: <UserCog className="w-6 h-6" />,
      color: 'orange'
    },
    {
      step: '4',
      title: 'Dashboard Redirect',
      description: 'Admin or User dashboard',
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'green'
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
        Authentication Flow
      </h2>
      <p className="text-gray-600 mb-8">
        Secure, role-based authentication system
      </p>

      <div className="flex items-center justify-between">
        {flowSteps.map((step, index) => (
          <div key={step.step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`w-16 h-16 bg-${step.color}-50 rounded-xl flex items-center justify-center mb-3`}>
                <div className={`text-${step.color}-600`}>
                  {step.icon}
                </div>
              </div>
              <div className="text-center max-w-[150px]">
                <p className="font-semibold text-gray-900 mb-1">
                  {step.title}
                </p>
                <p className="text-xs text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
            {index < flowSteps.length - 1 && (
              <ArrowRight className="w-6 h-6 text-gray-400 mx-4" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200 grid grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Admin Access</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Upload & manage resources</li>
            <li>• Organize by category & subject</li>
            <li>• Manage user permissions</li>
            <li>• View analytics & reports</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">User Access</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Search & filter resources</li>
            <li>• Download study materials</li>
            <li>• Submit ratings & feedback</li>
            <li>• Track download history</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
