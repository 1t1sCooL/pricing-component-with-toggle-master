import './switch.css';

export interface SwitchProps {
  readonly checked: boolean;
  readonly labelledBy: string;
  readonly onToggle: () => void;
}

export const Switch = ({ checked, labelledBy, onToggle }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    className="switch"
    aria-checked={checked ? 'true' : 'false'}
    aria-labelledby={labelledBy}
    onClick={onToggle}
  >
    <span className="switch__knob" aria-hidden="true" />
  </button>
);
