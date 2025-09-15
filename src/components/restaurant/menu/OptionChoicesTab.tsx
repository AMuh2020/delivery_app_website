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
import { MenuItem, MenuItemOption, MenuItemOptionChoice } from "@/types/restaurant";
import { formatCurrency } from "@/lib/utils";

interface OptionChoicesTabProps {
  menuItems: MenuItem[];
  isLoading: boolean;
  error: any;
}

export default function OptionChoicesTab({ menuItems, isLoading, error }: OptionChoicesTabProps) {
  // States
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedOption, setSelectedOption] = useState<MenuItemOption | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<MenuItemOptionChoice | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price_modifier: "0.00",
    is_available: true,
    is_default: false,
    display_order: 0,
  });
  const [expandedOptions, setExpandedOptions] = useState<Set<number>>(new Set());

  const queryClient = useQueryClient();

  // Mutations
  const createMutation = useMutation({
    mutationFn: ({ menuItemId, optionId, data }: { menuItemId: number; optionId: number; data: any }) => {
      return menuAPI.createOptionChoice(menuItemId, optionId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-data"] });
      setIsAddDialogOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ menuItemId, optionId, choiceId, data }: { 
      menuItemId: number; 
      optionId: number; 
      choiceId: number; 
      data: any 
    }) => {
      return menuAPI.updateOptionChoice(menuItemId, optionId, choiceId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu-data"] });
      setIsEditDialogOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: ({ menuItemId, optionId, choiceId }: { 
      menuItemId: number; 
      optionId: number; 
      choiceId: number 
    }) => {
      return menuAPI.deleteOptionChoice(menuItemId, optionId, choiceId);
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
      price_modifier: "0.00",
      is_available: true,
      is_default: false,
      display_order: 0,
    });
    setSelectedChoice(null);
  };

  const handleEdit = (choice: MenuItemOptionChoice, option: MenuItemOption, menuItem: MenuItem) => {
    setSelectedChoice(choice);
    setSelectedOption(option);
    setSelectedItem(menuItem);
    setFormData({
      name: choice.name,
      description: choice.description || "",
      price_modifier: choice.price_modifier,
      is_available: choice.is_available,
      is_default: choice.is_default || false,
      display_order: choice.display_order || 0,
    });
    setIsEditDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !selectedOption) return;
    
    if (selectedChoice) {
      updateMutation.mutate({ 
        menuItemId: selectedItem.id,
        optionId: selectedOption.id,
        choiceId: selectedChoice.id,
        data: formData 
      });
    } else {
      createMutation.mutate({ 
        menuItemId: selectedItem.id,
        optionId: selectedOption.id,
        data: formData 
      });
    }
  };

  const toggleExpanded = (optionId: number) => {
    const newExpanded = new Set(expandedOptions);
    if (newExpanded.has(optionId)) {
      newExpanded.delete(optionId);
    } else {
      newExpanded.add(optionId);
    }
    setExpandedOptions(newExpanded);
  };

  // Filter items that have options
  const itemsWithOptions = menuItems.filter((item: MenuItem) => item.options && item.options.length > 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading option choices...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-600 mb-2">Error loading option choices</div>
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
          <h3 className="text-lg font-semibold">Option Choices</h3>
          <p className="text-sm text-gray-600">Manage individual choices for menu item options</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {itemsWithOptions.map((item: MenuItem) => (
              <div key={item.id} className="border rounded-lg p-4">
                <div className="font-medium text-lg mb-3">{item.name}</div>
                <div className="space-y-2">
                  {item.options?.map((option: MenuItemOption) => (
                    <Collapsible key={option.id} 
                      open={expandedOptions.has(option.id)}
                      onOpenChange={() => toggleExpanded(option.id)}
                    >
                      <CollapsibleTrigger asChild>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                          <div className="flex items-center space-x-3">
                            {expandedOptions.has(option.id) ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                            <div>
                              <div className="font-medium">{option.name}</div>
                              <div className="text-sm text-gray-500">
                                {option.choices?.length || 0} choices
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem(item);
                              setSelectedOption(option);
                              resetForm();
                              setIsAddDialogOpen(true);
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Choice
                          </Button>
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="ml-8 mt-3 space-y-2">
                          {option.choices?.map((choice: MenuItemOptionChoice) => (
                            <div key={choice.id} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                              <div>
                                <div className="flex items-center space-x-2">
                                  <span className="font-medium">{choice.name}</span>
                                  {choice.is_default && (
                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                      Default
                                    </span>
                                  )}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {choice.description && <span>{choice.description} • </span>}
                                  {/* {choice.price_modifier !== "0.00" && ( */}
                                    <span>+{formatCurrency(parseFloat(choice.price_modifier))}</span>
                                  {/* )} */}
                                  {/* {choice.is_available ? "Available" : "Unavailable"} */}
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEdit(choice, option, item)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteMutation.mutate({ 
                                    menuItemId: item.id, 
                                    optionId: option.id,
                                    choiceId: choice.id 
                                  })}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                          {(!option.choices || option.choices.length === 0) && (
                            <div className="text-center py-4 text-gray-500">
                              No choices for this option
                            </div>
                          )}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {itemsWithOptions.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No menu items with options found</p>
              <p className="text-sm text-gray-400 mt-2">Create some menu item options first</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Choice Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Choice to {selectedOption?.name}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="choice-name">Choice Name</Label>
              <Input
                id="choice-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="choice-description">Description</Label>
              <Textarea
                id="choice-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
              />
            </div>
            <div>
              <Label htmlFor="choice-price">Price Modifier</Label>
              <Input
                id="choice-price"
                type="number"
                step="0.01"
                value={formData.price_modifier}
                onChange={(e) => setFormData({ ...formData, price_modifier: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">Additional cost for this choice (can be negative)</p>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="choice-available"
                checked={formData.is_available}
                onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
              />
              <Label htmlFor="choice-available">Available</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="choice-default"
                checked={formData.is_default}
                onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
              />
              <Label htmlFor="choice-default">Default Choice</Label>
            </div>
            <div className="flex justify-end space-x-2">
              <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Creating..." : "Create Choice"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Choice Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Choice</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="edit-choice-name">Choice Name</Label>
              <Input
                id="edit-choice-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-choice-description">Description</Label>
              <Textarea
                id="edit-choice-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
              />
            </div>
            <div>
              <Label htmlFor="edit-choice-price">Price Modifier</Label>
              <Input
                id="edit-choice-price"
                type="number"
                step="0.01"
                value={formData.price_modifier}
                onChange={(e) => setFormData({ ...formData, price_modifier: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">Additional cost for this choice (can be negative)</p>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="edit-choice-available"
                checked={formData.is_available}
                onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
              />
              <Label htmlFor="edit-choice-available">Available</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="edit-choice-default"
                checked={formData.is_default}
                onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
              />
              <Label htmlFor="edit-choice-default">Default Choice</Label>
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
