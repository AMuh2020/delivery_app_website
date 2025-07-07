"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ListOrdered, FolderOpen, Settings, Tag } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { menuAPI } from "@/lib/api";
import { MenuItem, MenuCategory } from "@/types/restaurant";
import MenuItemsTab from "./MenuItemsTab";
import CategoriesTab from "./CategoriesTab";
import MenuItemOptionsTab from "./MenuItemOptionsTab";
import OptionChoicesTab from "./OptionChoicesTab";

export default function MenuManagement() {
  // Tab state
  const [activeTab, setActiveTab] = useState("items");

  // Fetch all menu data
  const { data: menuData, isLoading, error } = useQuery({
    queryKey: ["menu-data"],
    queryFn: async () => {
      try {
        const result = await menuAPI.getMenuItems();
        console.log('Menu API response:', result);
        return result;
      } catch (error) {
        console.error('Error fetching menu data:', error);
        throw error;
      }
    },
  });

  // Fetch categories separately
  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: menuAPI.getCategories,
  });

  // Extract data
  const menuItems = menuData?.items || [];
  const categories = categoriesData || menuData?.categories || [];
  
  // Get unique categories from items if needed
  const allCategories = useMemo(() => {
    if (Array.isArray(categories) && categories.length > 0) {
      return categories;
    }
    
    if (Array.isArray(menuItems) && menuItems.length > 0) {
      const uniqueCategories = menuItems
        .map((item: MenuItem) => item.category)
        .filter((category, index, self) => 
          self.findIndex(c => c.id === category.id) === index
        );
      return uniqueCategories;
    }
    
    return [];
  }, [menuData, menuItems, categories]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading menu...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-600 mb-2">Error loading menu data</div>
          <div className="text-sm text-gray-500">
            {error?.message || 'Unknown error'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-gray-600">Manage your restaurant&apos;s menu items, categories, and options</p>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="items" className="flex items-center gap-2">
            <ListOrdered className="h-4 w-4" />
            Menu Items
          </TabsTrigger>
          <TabsTrigger value="categories" className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4" />
            Categories
          </TabsTrigger>
          <TabsTrigger value="options" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Item Options
          </TabsTrigger>
          <TabsTrigger value="choices" className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Option Choices
          </TabsTrigger>
        </TabsList>

        {/* Menu Items Tab */}
        <TabsContent value="items">
          <MenuItemsTab 
            menuItems={menuItems}
            categories={allCategories}
            isLoading={isLoading}
            error={error}
          />
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <CategoriesTab 
            categories={allCategories}
            menuItems={menuItems}
            isLoading={isLoading}
            error={error}
          />
        </TabsContent>

        {/* Menu Item Options Tab */}
        <TabsContent value="options">
          <MenuItemOptionsTab 
            menuItems={menuItems}
            isLoading={isLoading}
            error={error}
          />
        </TabsContent>

        {/* Option Choices Tab */}
        <TabsContent value="choices">
          <OptionChoicesTab 
            menuItems={menuItems}
            isLoading={isLoading}
            error={error}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
