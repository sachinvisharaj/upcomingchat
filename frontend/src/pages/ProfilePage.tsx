import { useState } from 'react';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Edit2, Save, X, Upload, Coins, Calendar } from 'lucide-react';
import { Gender, ExternalBlob } from '../backend';

export default function ProfilePage() {
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedGender, setEditedGender] = useState<Gender>(Gender.other);
  const [profilePicPreview, setProfilePicPreview] = useState<string | null>(null);
  const [profilePicBlob, setProfilePicBlob] = useState<ExternalBlob | null>(null);

  const handleEdit = () => {
    if (userProfile) {
      setEditedName(userProfile.name);
      setEditedGender(userProfile.gender);
      setProfilePicPreview(null);
      setProfilePicBlob(null);
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setProfilePicPreview(null);
    setProfilePicBlob(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const uint8Array = new Uint8Array(arrayBuffer);
        const blob = ExternalBlob.fromBytes(uint8Array);
        setProfilePicBlob(blob);
        setProfilePicPreview(URL.createObjectURL(file));
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleSave = () => {
    if (userProfile && editedName.trim()) {
      saveProfile.mutate(
        {
          name: editedName.trim(),
          gender: editedGender,
          profilePic: profilePicBlob || userProfile.profilePic,
          coinBalance: userProfile.coinBalance,
          lastRewardTime: userProfile.lastRewardTime,
        },
        {
          onSuccess: () => {
            setIsEditing(false);
            setProfilePicPreview(null);
            setProfilePicBlob(null);
          },
        }
      );
    }
  };

  const getGenderDisplay = (gender: Gender): string => {
    switch (gender) {
      case Gender.male:
        return 'Male';
      case Gender.female:
        return 'Female';
      case Gender.other:
        return 'Other';
      default:
        return 'Not specified';
    }
  };

  const getProfilePicUrl = (): string | undefined => {
    if (profilePicPreview) return profilePicPreview;
    if (userProfile?.profilePic) {
      return userProfile.profilePic.getDirectURL();
    }
    return undefined;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="py-12 text-center">
            <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Profile not found. Please log in again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">My Profile</CardTitle>
              <CardDescription>Manage your personal information and preferences</CardDescription>
            </div>
            {!isEditing && (
              <Button onClick={handleEdit} variant="outline">
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Picture and Basic Info */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-primary/10">
                <AvatarImage src={getProfilePicUrl()} />
                <AvatarFallback className="bg-primary/10 text-primary text-4xl">
                  {userProfile.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <Label htmlFor="profile-pic-edit" className="absolute bottom-0 right-0 cursor-pointer">
                  <div className="bg-primary text-primary-foreground rounded-full p-2 hover:bg-primary/90 transition-colors">
                    <Upload className="h-4 w-4" />
                  </div>
                  <Input
                    id="profile-pic-edit"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </Label>
              )}
            </div>

            <div className="flex-1 space-y-4 w-full">
              {isEditing ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Name</Label>
                    <Input
                      id="edit-name"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-gender">Gender</Label>
                    <Select value={editedGender} onValueChange={(value) => setEditedGender(value as Gender)}>
                      <SelectTrigger id="edit-gender">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={Gender.male}>Male</SelectItem>
                        <SelectItem value={Gender.female}>Female</SelectItem>
                        <SelectItem value={Gender.other}>Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSave} disabled={saveProfile.isPending || !editedName.trim()}>
                      <Save className="h-4 w-4 mr-2" />
                      {saveProfile.isPending ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button onClick={handleCancel} variant="outline" disabled={saveProfile.isPending}>
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="text-2xl font-bold">{userProfile.name}</h3>
                    <p className="text-muted-foreground">{getGenderDisplay(userProfile.gender)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      NDA Aspirant
                    </Badge>
                  </div>
                </>
              )}
            </div>
          </div>

          <Separator />

          {/* Profile Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950 dark:to-amber-950 border border-yellow-200 dark:border-yellow-800">
              <div className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-900">
                <Coins className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Uccoins Balance</p>
                <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
                  {Number(userProfile.coinBalance).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              <div className="p-2 rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Reward</p>
                <p className="text-lg font-semibold">
                  {new Date(Number(userProfile.lastRewardTime) / 1000000).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>About Your Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>
            Your profile information helps us personalize your experience on the NDA Academy platform. Keep your
            profile updated to get the most out of our features.
          </p>
          <p>
            Earn Uccoins by staying active on the platform and use them to unlock exclusive content and features in the
            future.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
