import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type JobSearchBarProps = {
  dictionary: HomeDictionary["search"];
};

export function JobSearchBar({ dictionary }: JobSearchBarProps) {
  return (
    <div className="surface-card mt-10 w-full rounded-2xl p-2 sm:p-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
        <Input placeholder={dictionary.placeholder} />
        <Select className="sm:w-44">
          <option>{dictionary.allCountries}</option>
        </Select>
        <Button variant="primary" className="w-full sm:w-40">
          {dictionary.button}
        </Button>
      </div>
    </div>
  );
}
