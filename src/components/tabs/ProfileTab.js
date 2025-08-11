import React from 'react';
import { User, Building2, MapPin, DollarSign, Calendar, TrendingUp, Phone, Mail, Users, CalendarDays } from 'lucide-react';

const ProfileTab = ({ restaurant }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRiskColor = (creditScore) => {
    if (creditScore >= 750) return 'text-green-600 bg-green-100';
    if (creditScore >= 700) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getProgressPercentage = () => {
    return ((restaurant.loan.amountPaid / restaurant.loan.amount) * 100).toFixed(1);
  };

  return (
    <div className="space-y-6">
      {/* Owner Information */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <User className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Business Owner Information</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Owner Name</label>
              <p className="mt-1 text-lg text-gray-900">{restaurant.owner.name}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Credit Score</label>
              <div className="mt-1 flex items-center space-x-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getRiskColor(restaurant.owner.creditScore)}`}>
                  {restaurant.owner.creditScore}
                </span>
                <span className="text-sm text-gray-500">
                  {restaurant.owner.creditScore >= 750 ? 'Excellent' : 
                   restaurant.owner.creditScore >= 700 ? 'Good' : 'Fair'}
                </span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <div className="mt-1 flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <a href={`mailto:${restaurant.owner.email}`} className="text-primary-600 hover:text-primary-700">
                  {restaurant.owner.email}
                </a>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <div className="mt-1 flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-400" />
                <a href={`tel:${restaurant.owner.phone}`} className="text-primary-600 hover:text-primary-700">
                  {restaurant.owner.phone}
                </a>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Business Founded</label>
              <div className="mt-1 flex items-center space-x-2">
                <CalendarDays className="h-4 w-4 text-gray-400" />
                <span className="text-lg text-gray-900">{restaurant.business.founded}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Number of Employees</label>
              <div className="mt-1 flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-400" />
                <span className="text-lg text-gray-900">{restaurant.business.employees}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Information */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Building2 className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <p className="mt-1 text-gray-900 leading-relaxed">{restaurant.business.description}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <div className="mt-1 flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-400" />
              <span className="text-gray-900">{restaurant.business.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Information */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <DollarSign className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Loan Information</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Loan Amount</label>
              <p className="mt-1 text-2xl font-bold text-green-600">{formatCurrency(restaurant.loan.amount)}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Interest Rate</label>
              <p className="mt-1 text-lg text-gray-900">{restaurant.loan.interestRate}%</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Loan Term</label>
              <p className="mt-1 text-lg text-gray-900">{restaurant.loan.term}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Start Date</label>
              <div className="mt-1 flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-lg text-gray-900">{formatDate(restaurant.loan.startDate)}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Amount Paid</label>
              <p className="mt-1 text-xl font-semibold text-blue-600">{formatCurrency(restaurant.loan.amountPaid)}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Amount Remaining</label>
              <p className="mt-1 text-xl font-semibold text-red-600">{formatCurrency(restaurant.loan.amountRemaining)}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Repayment Cycle</label>
              <p className="mt-1 text-lg text-gray-900">{restaurant.loan.repaymentCycle}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Progress</label>
              <div className="mt-2">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                  <span>Payment Progress</span>
                  <span>{getProgressPercentage()}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;

