import { OverlayPanel } from "primereact/overlaypanel";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { useRef, useState } from "react";

interface Props {
  onApply: (count: number) => void;
  selectedCount: number;
}

export const RowSelectionOverlay = ({ onApply, selectedCount }: Props) => {
  const overlayRef = useRef<OverlayPanel>(null);
  const [count, setCount] = useState<number | null>(null);

  return (
    <>
      <Button
        label={`Selected (${selectedCount})`}
        icon="pi pi-check-square"
        onClick={(e) => overlayRef.current?.toggle(e)}
      />

      <OverlayPanel ref={overlayRef}>
        <div className="flex flex-column gap-3 min-w-[220px]">
          {/* ✅ Selected count display */}
          <div className="text-sm text-gray-600">
            Selected rows:{" "}
            <span className="font-semibold text-gray-900">{selectedCount}</span>
          </div>

          <InputNumber
            value={count}
            onValueChange={(e) => setCount(e.value)}
            placeholder="Select rows (current page)"
          />

          <Button
            label="Apply"
            onClick={() => {
              if (count && count > 0) {
                onApply(count);
                overlayRef.current?.hide();
              }
            }}
          />
        </div>
      </OverlayPanel>
    </>
  );
};
