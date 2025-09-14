import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Edit3, Users, Settings, Calendar, Weight, Ruler, Heart, Plus, ChevronRight, FileText, Phone } from 'lucide-react';

export function ProfileScreen() {
  const caregivers = [
    { id: 1, name: 'Sarah Johnson', role: 'Owner', avatar: '', isOwner: true },
    { id: 2, name: 'Mike Chen', role: 'Walker', avatar: '', isOwner: false },
    { id: 3, name: 'Emma Davis', role: 'Sitter', avatar: '', isOwner: false }
  ];

  const petInfo = {
    name: 'Max',
    breed: 'Golden Retriever',
    dateOfBirth: '2021-03-15',
    weight: '32 kg',
    age: '3 years old',
    gender: 'Male',
    color: 'Golden'
  };

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/90 p-6 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <button className="text-white hover:text-white/80">
            <Settings size={20} />
          </button>
        </div>

        {/* Pet Profile Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <div className="text-center">
            <div className="relative inline-block mb-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1559725482-8f2970cb2b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwZG9nJTIwYXZhdGFyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3Njc0MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt={`${petInfo.name} profile`}
                className="w-24 h-24 rounded-lg object-cover border-2 border-white shadow-lg"
              />
              <button className="absolute top-1 right-1 w-6 h-6 bg-primary text-primary-foreground rounded-md flex items-center justify-center shadow-md hover:bg-primary/90">
                <Edit3 size={12} />
              </button>
            </div>
            <h2 className="text-lg font-semibold mb-1">{petInfo.name}</h2>
            <p className="text-sm text-muted-foreground mb-3">{petInfo.breed}</p>
            
            {/* Info chips */}
            <div className="flex items-center justify-center space-x-2 flex-wrap gap-1">
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {petInfo.age}
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">
                {petInfo.gender}
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">
                {petInfo.weight}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 -mt-6 space-y-6">
        {/* Pet Details */}
        <div className="bg-card rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Pet Details</h3>
            <button className="text-primary text-sm font-medium flex items-center space-x-1">
              <Edit3 size={14} />
              <span>Edit</span>
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center space-x-3 p-3 bg-secondary/30 rounded-lg">
              <Calendar size={16} className="text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Date of Birth</p>
                <p className="text-sm font-medium">{new Date(petInfo.dateOfBirth).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-secondary/30 rounded-lg">
              <Weight size={16} className="text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Weight</p>
                <p className="text-sm font-medium">{petInfo.weight}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-secondary/30 rounded-lg">
              <Heart size={16} className="text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Breed</p>
                <p className="text-sm font-medium">{petInfo.breed}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-secondary/30 rounded-lg">
              <Ruler size={16} className="text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Color</p>
                <p className="text-sm font-medium">{petInfo.color}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Caregivers */}
        <div className="bg-card rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Users size={20} className="text-muted-foreground" />
              <h3 className="text-lg font-medium">Caregivers</h3>
            </div>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              {caregivers.length} members
            </span>
          </div>

          <div className="space-y-2">
            {caregivers.map((caregiver) => (
              <div key={caregiver.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors">
                <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-blue-200 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-semibold">
                    {caregiver.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="text-sm font-medium">{caregiver.name}</p>
                    {caregiver.isOwner && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">Owner</span>
                    )}
                    {caregiver.role === 'Sitter' && (
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full">Sitter</span>
                    )}
                    {caregiver.role === 'Walker' && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full">Walker</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{caregiver.role}</p>
                </div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </div>
            ))}
          </div>

          <button className="w-full mt-4 p-3 border-2 border-dashed border-border rounded-lg text-sm font-medium text-muted-foreground hover:bg-primary/5 hover:border-primary transition-colors flex items-center justify-center space-x-2">
            <Plus size={16} />
            <span>Invite Caregiver</span>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-lg p-4 border border-border hover:shadow-sm transition-shadow cursor-pointer">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText size={20} className="text-primary" />
              </div>
              <p className="text-sm font-medium mb-1">Health Records</p>
              <p className="text-xs text-muted-foreground">View medical history</p>
            </div>
          </div>
          
          <div className="bg-card rounded-lg p-4 border border-border hover:shadow-sm transition-shadow cursor-pointer">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Phone size={20} className="text-blue-600" />
              </div>
              <p className="text-sm font-medium mb-1">Vet Contacts</p>
              <p className="text-xs text-muted-foreground">Emergency contacts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}