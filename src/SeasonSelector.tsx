import { SEASONS } from "./years";
import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/dropdown/dropdown.js";
import "@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";

export function SeasonSelector({
  year,
  onSelect,
}: {
  year: number;
  onSelect: (year: number) => void;
}) {
  if (SEASONS.length <= 1) return null;

  const current = SEASONS.find((season) => season.year === year);

  return (
    <wa-dropdown class="season-dropdown" size="s" placement="bottom-end" distance={4}>
      <wa-button
        slot="trigger"
        class="season-trigger"
        size="s"
        appearance="filled"
        pill
        with-caret
      >
        {current?.label ?? year}
      </wa-button>
      {SEASONS.map((season) => (
        <wa-dropdown-item
          key={season.year}
          value={String(season.year)}
          onClick={() => {
            if (season.year !== year) onSelect(season.year);
          }}
        >
          <wa-icon
            slot="icon"
            name="check"
            style={season.year === year ? "" : "visibility: hidden;"}
          />
          {season.label}
        </wa-dropdown-item>
      ))}
    </wa-dropdown>
  );
}
