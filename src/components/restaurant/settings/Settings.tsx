"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Save, Upload, User, Clock, Phone, DollarSign, MapPin, Camera, Tag, Truck, Users, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { restaurantAPI, cuisinesAPI } from "@/lib/api";
import { RestaurantProfileForm, Cuisine } from "@/types/restaurant";
import StaffManagement from "./staff/StaffManagement";
import Image from "next/image";

export default function Settings() {
  const [formData, setFormData] = useState<RestaurantProfileForm>({
    name: "",
    description: "",
    phone_number: "",
    email: "",
    delivery_fee: "0.00",
    min_order_value: "",
    average_delivery_time_minutes: undefined,
    is_active: true,
    opening_time: "09:00:00",
    closing_time: "22:00:00",
    own_riders: false,
    own_riders_delivery_fee: "0.00",
    rider_cash_on_delivery: false,
    cuisines: [],
  });

  const [selectedFiles, setSelectedFiles] = useState<{
    logo: File | null;
    banner: File | null;
  }>({
    logo: null,
    banner: null,
  });

  const queryClient = useQueryClient();

  // Fetch restaurant profile
  const { data: profile, isLoading } = useQuery({
    queryKey: ["restaurant-profile"],
    queryFn: restaurantAPI.getProfile,
  });

  // Fetch all available cuisines
  const { data: availableCuisines, isLoading: cuisinesLoading } = useQuery({
    queryKey: ["cuisines"],
    queryFn: cuisinesAPI.getAll,
  });

  // Update form data when profile is loaded
  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        description: profile.description || "",
        phone_number: profile.phone_number || "",
        email: profile.email || "",
        delivery_fee: profile.delivery_fee || "0.00",
        min_order_value: profile.min_order_value || "",
        average_delivery_time_minutes: profile.average_delivery_time_minutes || undefined,
        is_active: profile.is_active ?? true,
        opening_time: profile.opening_time || "09:00:00",
        closing_time: profile.closing_time || "22:00:00",
        own_riders: profile.own_riders ?? false,
        own_riders_delivery_fee: profile.own_riders_delivery_fee || "0.00",
        rider_cash_on_delivery: profile.rider_cash_on_delivery ?? true,
        cuisines: profile.cuisines?.map((c: Cuisine) => c.id) || [], // Extract IDs from cuisine objects
      });
    }
  }, [profile]);

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: restaurantAPI.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurant-profile"] });
      // Show success message
    },
  });

  // Upload logo mutation
  const uploadLogoMutation = useMutation({
    mutationFn: restaurantAPI.uploadLogo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurant-profile"] });
      setSelectedFiles(prev => ({ ...prev, logo: null }));
    },
  });

  // Upload banner mutation
  const uploadBannerMutation = useMutation({
    mutationFn: restaurantAPI.uploadBanner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurant-profile"] });
      setSelectedFiles(prev => ({ ...prev, banner: null }));
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof RestaurantProfileForm, value: string | boolean | number | string[] | undefined) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCuisineToggle = (cuisineId: number, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        cuisines: [...prev.cuisines, cuisineId]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        cuisines: prev.cuisines.filter(id => id !== cuisineId)
      }));
    }
  };

  const handleFileChange = (type: 'logo' | 'banner', file: File | null) => {
    setSelectedFiles(prev => ({ ...prev, [type]: file }));
  };

  const handleUploadLogo = () => {
    if (selectedFiles.logo) {
      uploadLogoMutation.mutate(selectedFiles.logo);
    }
  };

  const handleUploadBanner = () => {
    if (selectedFiles.banner) {
      uploadBannerMutation.mutate(selectedFiles.banner);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Restaurant Settings</h1>
          <p className="text-gray-600">Manage your restaurant profile and preferences</p>
        </div>
      </div>
      
      <Tabs defaultValue="restaurant-profile" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="restaurant-profile" className="flex items-center gap-2">
            <Store className="h-4 w-4" />
            Restaurant Profile
          </TabsTrigger>
          <TabsTrigger value="staff-accounts" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Staff Accounts
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="restaurant-profile" className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Basic Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Restaurant Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter restaurant name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ""}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Tell customers about your restaurant..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>Contact Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone_number">Phone Number</Label>
                <Input
                  id="phone_number"
                  type="tel"
                  value={formData.phone_number}
                  onChange={(e) => handleInputChange("phone_number", e.target.value)}
                  placeholder="Enter phone number"
                  required
                />
              </div>
              <div>
                <Label htmlFor="average_delivery_time">Average Delivery Time (minutes)</Label>
                <Input
                  id="average_delivery_time"
                  type="number"
                  value={formData.average_delivery_time_minutes || ""}
                  onChange={(e) => handleInputChange("average_delivery_time_minutes", parseInt(e.target.value) || undefined)}
                  placeholder="e.g., 30"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pricing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Pricing</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="delivery_fee">Delivery Fee ($)</Label>
                <Input
                  id="delivery_fee"
                  type="number"
                  step="0.01"
                  value={formData.delivery_fee}
                  onChange={(e) => handleInputChange("delivery_fee", e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <Label htmlFor="min_order_value">Minimum Order Value ($)</Label>
                <Input
                  id="min_order_value"
                  type="number"
                  step="0.01"
                  value={formData.min_order_value || ""}
                  onChange={(e) => handleInputChange("min_order_value", e.target.value)}
                  placeholder="Optional minimum order amount"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Operating Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Operating Hours</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="opening_time">Opening Time</Label>
                <Input
                  id="opening_time"
                  type="time"
                  value={formData.opening_time}
                  onChange={(e) => handleInputChange("opening_time", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="closing_time">Closing Time</Label>
                <Input
                  id="closing_time"
                  type="time"
                  value={formData.closing_time}
                  onChange={(e) => handleInputChange("closing_time", e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Options */}
        {/* <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Truck className="h-5 w-5" />
              <span>Delivery Options</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="own_riders"
                checked={formData.own_riders}
                onChange={(e) => handleInputChange("own_riders", e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <Label htmlFor="own_riders" className="text-sm">
                Restaurant has own delivery riders
              </Label>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              Enable this if your restaurant provides its own delivery service instead of using our platform&apos;s riders.
            </p>

            {formData.own_riders && (
              <div className="mb-4">
                <Label htmlFor="own_riders_delivery_fee">Own Riders Delivery Fee ($)</Label>
                <Input
                  id="own_riders_delivery_fee"
                  type="number"
                  step="0.01"
                  value={formData.own_riders_delivery_fee}
                  onChange={(e) => handleInputChange("own_riders_delivery_fee", e.target.value)}
                  placeholder="0.00"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Set the delivery fee charged when using your own delivery riders.
                </p>
              </div>
            )}

            <div className="border-t pt-4 mt-2">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="rider_cash_on_delivery"
                  checked={formData.rider_cash_on_delivery}
                  onChange={(e) => handleInputChange("rider_cash_on_delivery", e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <Label htmlFor="rider_cash_on_delivery" className="text-sm">
                  Accept Cash Payment to Driver
                </Label>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Allow customers to pay the driver with cash at the time of delivery. If disabled, only online payment options will be available.
              </p>
            </div>
          </CardContent>
        </Card> */}

        {/* Cuisines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Tag className="h-5 w-5" />
              <span>Cuisine Types</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">Select the cuisine types that best describe your restaurant:</p>
            
            {/* Selected Cuisines Display */}
            {formData.cuisines.length > 0 && profile?.cuisines && (
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg">
                {profile.cuisines
                  .filter((cuisine: Cuisine) => formData.cuisines.includes(cuisine.id))
                  .map((cuisine: Cuisine) => (
                    <Badge key={`selected-cuisine-${cuisine.id}`} variant="default" className="bg-[#1565c0]">
                      {cuisine.name}
                    </Badge>
                  ))}
              </div>
            )}

            {/* Cuisine Selection */}
            {availableCuisines && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {availableCuisines.map((cuisine: Cuisine) => (
                  <div key={`available-cuisine-${cuisine.id}`} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`cuisine-${cuisine.id}`}
                      checked={formData.cuisines.includes(cuisine.id)}
                      onChange={(e) => handleCuisineToggle(cuisine.id, e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <Label 
                      htmlFor={`cuisine-${cuisine.id}`}
                      className="text-sm font-normal cursor-pointer"
                    >
                      {cuisine.name}
                    </Label>
                  </div>
                ))}
              </div>
            )}
            
            {/* Loading state for cuisines */}
            {cuisinesLoading && (
              <div className="text-sm text-gray-500">Loading cuisine options...</div>
            )}
            
            {/* Contact note */}
            <p className="text-sm text-gray-500">
              Contact support@amalgbewa.com to add more cuisines.
            </p>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Restaurant Address</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile?.restaurant_address ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Street Address</Label>
                    <div className="p-2 bg-gray-50 rounded border text-gray-700">
                      {profile.restaurant_address.street_address}
                    </div>
                  </div>
                  <div>
                    <Label>City</Label>
                    <div className="p-2 bg-gray-50 rounded border text-gray-700">
                      {profile.restaurant_address.city}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>State</Label>
                    <div className="p-2 bg-gray-50 rounded border text-gray-700">
                      {profile.restaurant_address.state}
                    </div>
                  </div>
                  <div>
                    <Label>Postal Code</Label>
                    <div className="p-2 bg-gray-50 rounded border text-gray-700">
                      {profile.restaurant_address.postal_code}
                    </div>
                  </div>
                  <div>
                    <Label>Country</Label>
                    <div className="p-2 bg-gray-50 rounded border text-gray-700">
                      {profile.restaurant_address.country}
                    </div>
                  </div>
                </div>
                {(profile.restaurant_address.latitude && profile.restaurant_address.longitude) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Latitude</Label>
                      <div className="p-2 bg-gray-50 rounded border text-gray-700 font-mono text-sm">
                        {profile.restaurant_address.latitude}
                      </div>
                    </div>
                    <div>
                      <Label>Longitude</Label>
                      <div className="p-2 bg-gray-50 rounded border text-gray-700 font-mono text-sm">
                        {profile.restaurant_address.longitude}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No address information available</p>
              </div>
            )}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> Address information can only be modified by administrators. 
                Contact support at support@amalgbewa.com if you need to update your restaurant&apos;s address.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Account Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Account Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Account Name</Label>
                <div className="p-2 bg-gray-50 rounded border text-gray-700">
                  {profile?.account_name || 'Not set'}
                </div>
              </div>
              <div>
                <Label>Account Number</Label>
                <div className="p-2 bg-gray-50 rounded border text-gray-700">
                  {profile?.account_number || 'Not set'}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Bank Name</Label>
                <div className="p-2 bg-gray-50 rounded border text-gray-700">
                  {profile?.bank_name || 'Not set'}
                </div>
              </div>
              <div>
                <Label>Other Details</Label>
                <div className="p-2 bg-gray-50 rounded border text-gray-700">
                  {profile?.account_details || 'No additional details'}
                </div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> Banking and account information can only be modified by administrators.
                Contact support at support@amalgbewa.com if you need to update your payment details.
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Restaurant Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Restaurant Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => handleInputChange("is_active", e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <Label htmlFor="is_active" className="text-sm">
                Restaurant is currently accepting orders
              </Label>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              When disabled, customers won&apos;t be able to place new orders from your restaurant.
            </p>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={updateProfileMutation.isPending}
            className="flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>
              {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
            </span>
          </Button>
        </div>
      </form>

      {/* Image Upload Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Logo Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Camera className="h-5 w-5" />
              <span>Restaurant Logo</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                {profile?.logo ? (
                  <Image
                    src={profile.logo}
                    alt="Restaurant Logo"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <Upload className="h-8 w-8 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('logo', e.target.files?.[0] || null)}
                  className="hidden"
                  id="logo-upload"
                />
                <Label htmlFor="logo-upload">
                  <Button variant="outline" size="sm" type="button" asChild>
                    <span>Choose Logo</span>
                  </Button>
                </Label>
                {selectedFiles.logo && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleUploadLogo}
                    disabled={uploadLogoMutation.isPending}
                    className="ml-2"
                  >
                    {uploadLogoMutation.isPending ? "Uploading..." : "Upload"}
                  </Button>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Upload a logo for your restaurant
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Banner Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Banner Image</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                {profile?.banner_image ? (
                  <Image
                    src={profile.banner_image}
                    alt="Restaurant Banner"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <Upload className="h-8 w-8 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('banner', e.target.files?.[0] || null)}
                  className="hidden"
                  id="banner-upload"
                />
                <Label htmlFor="banner-upload">
                  <Button variant="outline" size="sm" type="button" asChild>
                    <span>Choose Banner</span>
                  </Button>
                </Label>
                {selectedFiles.banner && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleUploadBanner}
                    disabled={uploadBannerMutation.isPending}
                    className="ml-2"
                  >
                    {uploadBannerMutation.isPending ? "Uploading..." : "Upload"}
                  </Button>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Upload a banner image for your restaurant
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
        </TabsContent>
        
        <TabsContent value="staff-accounts" className="space-y-4">
          <StaffManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
