import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type JobSearchBarProps = {
  locale: Locale;
  dictionary: HomeDictionary["search"];
  countries: Array<{ id: number; name: string }>;
};

export function JobSearchBar({ locale, dictionary, countries }: JobSearchBarProps) {
  return (
    <form action={`/${locale}/jobs`} method="get" className="surface-card mt-10 w-full rounded-2xl p-2 sm:p-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
        <Input name="search" placeholder={dictionary.placeholder} />
        <Select name="country_id" className="sm:w-44">
          <option value="">{dictionary.allCountries}</option>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </Select>
        <Button variant="primary" className="w-full sm:w-40">
          {dictionary.button}
        </Button>
      </div>
    </form>
  );
}
