import { Chip } from "@/components/ui/Chip";

type CategoryChipsProps = {
  chips: string[];
};

export function CategoryChips({ chips }: CategoryChipsProps) {
  return (
    <div className="mt-5 flex flex-wrap justify-center gap-2">
      {chips.map((chip) => (
        <Chip key={chip}>{chip}</Chip>
      ))}
    </div>
  );
}
