"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  UserPlus, 
  Edit, 
  Trash2, 
  Key, 
  Search,
  MoreHorizontal
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { restaurantAPI } from "@/lib/api";
import { StaffMember, NewStaffMemberData, UpdateStaffMemberData, StaffRole } from "@/types/restaurant";
import { formatDate } from "@/lib/utils";

/**
 * StaffManagement component for handling restaurant staff accounts
 */
export default function StaffManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  
  const [newStaffData, setNewStaffData] = useState<NewStaffMemberData>({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    role: StaffRole.STAFF,
  });
  
  const [updateStaffData, setUpdateStaffData] = useState<UpdateStaffMemberData>({
    email: "",
    first_name: "",
    last_name: "",
    role: StaffRole.STAFF,
  });
  
  const [newPassword, setNewPassword] = useState("");
  
  const queryClient = useQueryClient();
  
  // Query for fetching all staff members
  const { data: staffList, isLoading, error } = useQuery({
    queryKey: ["staff"],
    queryFn: restaurantAPI.staff.getAll,
  });
  
  // Add staff mutation
  const addStaffMutation = useMutation({
    mutationFn: restaurantAPI.staff.add,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
      setIsAddDialogOpen(false);
      resetNewStaffForm();
    },
  });
  
  // Update staff mutation
  const updateStaffMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateStaffMemberData }) => 
      restaurantAPI.staff.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
      setIsEditDialogOpen(false);
    },
  });
  
  // Delete staff mutation
  const deleteStaffMutation = useMutation({
    mutationFn: (id: string) => restaurantAPI.staff.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
      setIsDeleteDialogOpen(false);
    },
  });
  
  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { new_password: string } }) => 
      restaurantAPI.staff.changePassword(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
      setIsPasswordDialogOpen(false);
      setNewPassword("");
    },
  });
  
  // Reset new staff form
  const resetNewStaffForm = () => {
    setNewStaffData({
      email: "",
      password: "",
      first_name: "",
      last_name: "",
      role: StaffRole.STAFF,
    });
  };
  
  // Open edit dialog with staff data
  const handleEditClick = (staff: StaffMember) => {
    setSelectedStaff(staff);
    setUpdateStaffData({
      email: staff.email,
      first_name: staff.first_name,
      last_name: staff.last_name,
      role: staff.staff_role,
    });
    setIsEditDialogOpen(true);
  };
  
  // Open delete confirmation dialog
  const handleDeleteClick = (staff: StaffMember) => {
    setSelectedStaff(staff);
    setIsDeleteDialogOpen(true);
  };
  
  // Open password change dialog
  const handleChangePasswordClick = (staff: StaffMember) => {
    setSelectedStaff(staff);
    setIsPasswordDialogOpen(true);
  };
  
  // Handle new staff form input changes
  const handleNewStaffInputChange = (field: keyof NewStaffMemberData, value: string) => {
    setNewStaffData(prev => ({ ...prev, [field]: value }));
  };
  
  // Handle update staff form input changes
  const handleUpdateStaffInputChange = (field: keyof UpdateStaffMemberData, value: string) => {
    setUpdateStaffData(prev => ({ ...prev, [field]: value }));
  };
  
  // Filter staff by search term
  const filteredStaff = staffList?.filter((staff: StaffMember) => 
    staff.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.email.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];
  
  // Submit handlers
  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    addStaffMutation.mutate(newStaffData);
  };
  
  const handleUpdateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStaff) {
      updateStaffMutation.mutate({
        id: selectedStaff.id,
        data: updateStaffData,
      });
    }
  };
  
  const handleDeleteStaff = () => {
    if (selectedStaff) {
      deleteStaffMutation.mutate(selectedStaff.id);
    }
  };
  
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStaff) {
      changePasswordMutation.mutate({
        id: selectedStaff.id,
        data: { new_password: newPassword },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading staff accounts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">
        <p>Error loading staff accounts. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with search and add button */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search staff accounts..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          className="w-full sm:w-auto"
        >
          <UserPlus className="h-4 w-4 mr-2" />
          Add New Staff Account
        </Button>
      </div>

      {/* Staff table */}
      <div className="border rounded-md">
        <Table>
          <TableCaption>List of staff accounts for your restaurant</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="w-[100px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStaff.length > 0 ? (
              filteredStaff.map((staff: StaffMember) => (
                <TableRow key={staff.id}>
                  <TableCell className="font-medium">
                    {staff.first_name} {staff.last_name}
                  </TableCell>
                  <TableCell>{staff.email}</TableCell>
                  <TableCell>
                    <Badge variant={staff.staff_role === StaffRole.MANAGER ? "default" : "outline"}>
                      {staff.staff_role === StaffRole.MANAGER ? "Manager" : "Staff"}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatDate(staff.created_at)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditClick(staff)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangePasswordClick(staff)}>
                          <Key className="h-4 w-4 mr-2" />
                          Change Password
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDeleteClick(staff)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6 text-gray-500">
                  {searchTerm 
                    ? "No staff accounts match your search" 
                    : "No staff accounts found. Add your first staff member!"}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add staff dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Staff Account</DialogTitle>
            <DialogDescription>
              Create a new staff account for your restaurant. Staff members can manage orders and menu items.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleAddStaff} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="first_name">First Name</Label>
                <Input
                  id="first_name"
                  value={newStaffData.first_name}
                  onChange={(e) => handleNewStaffInputChange("first_name", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="last_name">Last Name</Label>
                <Input
                  id="last_name"
                  value={newStaffData.last_name}
                  onChange={(e) => handleNewStaffInputChange("last_name", e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={newStaffData.email}
                onChange={(e) => handleNewStaffInputChange("email", e.target.value)}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={newStaffData.password}
                onChange={(e) => handleNewStaffInputChange("password", e.target.value)}
                required
                minLength={8}
              />
              <p className="text-xs text-gray-500 mt-1">
                Password must be at least 8 characters long
              </p>
            </div>
            
            <div>
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                value={newStaffData.role}
                onChange={(e) => handleNewStaffInputChange("role", e.target.value as StaffRole)}
                className="w-full p-2 border rounded-md"
              >
                <option value={StaffRole.STAFF}>Staff</option>
                <option value={StaffRole.MANAGER}>Manager</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Managers can access settings and add other staff members
              </p>
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsAddDialogOpen(false);
                  resetNewStaffForm();
                }}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={addStaffMutation.isPending}
              >
                {addStaffMutation.isPending ? "Creating..." : "Add Staff"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit staff dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Staff Account</DialogTitle>
            <DialogDescription>
              Update information for this staff account
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleUpdateStaff} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_first_name">First Name</Label>
                <Input
                  id="edit_first_name"
                  value={updateStaffData.first_name}
                  onChange={(e) => handleUpdateStaffInputChange("first_name", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit_last_name">Last Name</Label>
                <Input
                  id="edit_last_name"
                  value={updateStaffData.last_name}
                  onChange={(e) => handleUpdateStaffInputChange("last_name", e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="edit_email">Email Address</Label>
              <Input
                id="edit_email"
                type="email"
                value={updateStaffData.email}
                onChange={(e) => handleUpdateStaffInputChange("email", e.target.value)}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="edit_role">Role</Label>
              <select
                id="edit_role"
                value={updateStaffData.role}
                onChange={(e) => handleUpdateStaffInputChange("role", e.target.value as StaffRole)}
                className="w-full p-2 border rounded-md"
              >
                <option value={StaffRole.STAFF}>Staff</option>
                <option value={StaffRole.MANAGER}>Manager</option>
              </select>
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={updateStaffMutation.isPending}
              >
                {updateStaffMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Staff Account</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this staff account? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          {selectedStaff && (
            <div className="p-4 border rounded-md bg-gray-50">
              <p><strong>Name:</strong> {selectedStaff.first_name} {selectedStaff.last_name}</p>
              <p><strong>Email:</strong> {selectedStaff.email}</p>
              <p><strong>Role:</strong> {selectedStaff.staff_role}</p>
            </div>
          )}
          
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              type="button" 
              variant="destructive"
              onClick={handleDeleteStaff}
              disabled={deleteStaffMutation.isPending}
            >
              {deleteStaffMutation.isPending ? "Deleting..." : "Delete Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Change password dialog */}
      <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Set a new password for {selectedStaff?.first_name} {selectedStaff?.last_name}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <Label htmlFor="new_password">New Password</Label>
              <Input
                id="new_password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
              />
              <p className="text-xs text-gray-500 mt-1">
                Password must be at least 8 characters long
              </p>
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsPasswordDialogOpen(false);
                  setNewPassword("");
                }}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={changePasswordMutation.isPending}
              >
                {changePasswordMutation.isPending ? "Changing..." : "Change Password"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}