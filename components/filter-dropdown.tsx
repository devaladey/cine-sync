'use client';

import { useState } from 'react';
import { Filter, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';

interface FilterDropdownProps {
  items: string[];
  onFilterChange: (selected: string[]) => void;
  placeholder?: string;
}

export function FilterDropdown({ items, onFilterChange, placeholder = 'Filter' }: FilterDropdownProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const handleSelect = (item: string) => {
    const newSelected = selected.includes(item) ? selected.filter((i) => i !== item) : [...selected, item];
    setSelected(newSelected);
    onFilterChange(newSelected);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          {placeholder}
          {selected.length > 0 && <span className="ml-1 rounded-full bg-primary/20 px-2 py-0.5 text-xs">{selected.length}</span>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {items.map((item) => (
          <DropdownMenuCheckboxItem
            key={item}
            checked={selected.includes(item)}
            onCheckedChange={() => handleSelect(item)}
            className="cursor-pointer"
          >
            {item}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
