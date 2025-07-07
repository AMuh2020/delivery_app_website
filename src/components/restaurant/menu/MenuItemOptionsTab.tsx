"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { menuAPI } from "@/lib/api";
import { MenuItem, MenuItemOption } from "@/types/restaurant";

interface MenuItemOptionsTabProps {
  menuItems: MenuItem[];
  isLoading: boolean;
  error: any;
}

export default function MenuItemOptionsTab({ menuItems, isLoading, error }: MenuItemOptionsTabProps) {
  // States
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedOption, setSelectedOption] = useState<MenuItemOption | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    is_required: false,
    min_selections: 0,
    max_selections: 1,
    display_order: 0,
  });
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());

  const queryClient = useQueryClient();

  // Mutations
  const createMutation = useMutation({
    mutationFn: ({ menuItemId, data }: { menuItemId: number; data: any }) => {
      return menuAPI.createMenuItemOption(menuItemId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-data"] });
      setIsAddDialogOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ menuItemId, optionId, data }: { menuItemId: number; optionId: number; data: any }) => {
      return menuAPI.updateMenuItemOption(menuItemId, optionId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-data"] });
      setIsEditDialogOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ menuItemId, optionId }: { menuItemId: number; optionId: number }) => {
      return menuAPI.deleteMenuItemOption(menuItemId, optionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-data"] });
    },
  });

  // Form handlers
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      is_required: false,
      min_selections: 0,
      max_selections: 1,
      display_order: 0,
    });
    setSelectedOption(null);
  };

  const handleEdit = (option: MenuItemOption, menuItem: MenuItem) => {
    setSelectedOption(option);
    setSelectedItem(menuItem);
    setFormData({
      name: option.name,
      description: option.description || "",
      is_required: option.is_required,
      min_selections: option.min_selections,
      max_selections: option.max_selections,
      display_order: option.display_order || 0,
    });
    setIsEditDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    
    if (selectedOption) {
      updateMutation.mutate({ 
        menuItemId: selectedItem.id,
        optionId: selectedOption.id,
        data: formData 
      });
    } else {
      createMutation.mutate({ 
        menuItemId: selectedItem.id,
        data: formData 
      });
    }
  };

  const toggleExpanded = (itemId: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading menu item options...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-600 mb-2">Error loading menu item options</div>
          <div className="text-sm text-gray-500">
            {error?.message || 'Unknown error'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Menu Item Options</h3>
          <p className="text-sm text-gray-600">Configure customization options for your menu items</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {menuItems.map((item: MenuItem) => (
              <Collapsible key={item.id} 
                open={expandedItems.has(item.id)}
                onOpenChange={() => toggleExpanded(item.id)}
              >
                <CollapsibleTrigger asChild>
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      {expandedItems.has(item.id) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-gray-500">
                          {item.options?.length || 0} options
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                        resetForm();
                        setIsAddDialogOpen(true);
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Option
                    </Button>
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="ml-8 mt-4 space-y-2">
                    {item.options?.map((option: MenuItemOption) => (
                      <div key={option.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{option.name}</div>
                          <div className="text-sm text-gray-500">
                            {option.description && <span>{option.description} • </span>}
                            {option.is_required ? "Required" : "Optional"} • 
                            {option.min_selections}-{option.max_selections} selections
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(option, item)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteMutation.mutate({ 
                              menuItemId: item.id, 
                              optionId: option.id 
                            })}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {(!item.options || item.options.length === 0) && (
                      <div className="text-center py-4 text-gray-500">
                        No options for this item
                      </div>
                    )}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
          {menuItems.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No menu items found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Option Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Option to {selectedItem?.name}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="option-name">Option Name</Label>
              <Input
                id="option-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="option-description">Description</Label>
              <Textarea
                id="option-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="option-min">Min Selections</Label>
                <Input
                  id="option-min"
                  type="number"
                  min="0"
                  value={formData.min_selections}
                  onChange={(e) => setFormData({ ...formData, min_selections: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <Label htmlFor="option-max">Max Selections</Label>
                <Input
                  id="option-max"
                  type="number"
                  min="1"
                  value={formData.max_selections}
                  onChange={(e) => setFormData({ ...formData, max_selections: parseInt(e.target.value) || 1 })}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="option-required"
                checked={formData.is_required}
                onChange={(e) => setFormData({ ...formData, is_required: e.target.checked })}
              />
              <Label htmlFor="option-required">Required Option</Label>
            </div>
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Creating..." : "Create Option"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Option Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Option</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="edit-option-name">Option Name</Label>
              <Input
                id="edit-option-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-option-description">Description</Label>
              <Textarea
                id="edit-option-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-option-min">Min Selections</Label>
                <Input
                  id="edit-option-min"
                  type="number"
                  min="0"
                  value={formData.min_selections}
                  onChange={(e) => setFormData({ ...formData, min_selections: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <Label htmlFor="edit-option-max">Max Selections</Label>
                <Input
                  id="edit-option-max"
                  type="number"
                  min="1"
                  value={formData.max_selections}
                  onChange={(e) => setFormData({ ...formData, max_selections: parseInt(e.target.value) || 1 })}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="edit-option-required"
                checked={formData.is_required}
                onChange={(e) => setFormData({ ...formData, is_required: e.target.checked })}
              />
              <Label htmlFor="edit-option-required">Required Option</Label>
            </div>
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
