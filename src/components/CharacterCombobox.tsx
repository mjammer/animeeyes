"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Character } from "@/lib/types"

interface CharacterComboboxProps {
  characters: Character[];
  onSelect: (character: Character) => void;
  disabled?: boolean;
}

export function CharacterCombobox({ characters, onSelect, disabled }: CharacterComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className="w-full justify-between bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700 hover:text-white"
        >
          {value
            ? characters.find((character) => character.id === value)?.name
            : "Search character..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0 bg-slate-800 border-slate-700 text-white">
        <Command className="bg-slate-800 text-white">
          <CommandInput placeholder="Type name..." className="text-white placeholder:text-slate-400" />
          <CommandList>
            <CommandEmpty>No character found.</CommandEmpty>
            <CommandGroup>
              {characters.map((character) => (
                <CommandItem
                  key={character.id}
                  value={character.name} // Use name for search matching
                  onSelect={(currentValue) => {
                    // currentValue is the name in lowercase usually
                    const selected = characters.find((c) => c.name.toLowerCase() === currentValue.toLowerCase()) || character;
                    setValue(selected.id)
                    onSelect(selected)
                    setOpen(false)
                  }}
                  className="text-slate-200 aria-selected:bg-slate-700 aria-selected:text-white"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === character.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <div className="flex flex-col">
                    <span>{character.name}</span>
                    <span className="text-xs text-slate-400">{character.anime}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
