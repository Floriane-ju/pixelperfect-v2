import { memo } from 'react';
import type { HexColor } from '@/types';
import styles from './ColorSwatch.module.scss';

export interface ColorSwatchProps {
  color: HexColor;
  /** Couleur réellement affichée pendant l'édition en cours (aperçu). */
  displayColor?: HexColor;
  onColorChange: (color: HexColor) => void;
  onEdit?: (color: HexColor, y: number) => void;
  onHoverEnter?: (color: HexColor) => void;
  onHoverLeave?: () => void;
}

export const ColorSwatch = memo(function ColorSwatch({
  color,
  displayColor,
  onColorChange,
  onEdit,
  onHoverEnter,
  onHoverLeave,
}: ColorSwatchProps) {
  return (
    <button
      type="button"
      className={styles.swatch}
      style={{ background: displayColor ?? color }}
      title={color}
      aria-label={`Choisir ${color}`}
      onClick={e => (onEdit ? onEdit(color, e.clientY) : onColorChange(color))}
      onPointerEnter={onHoverEnter ? () => onHoverEnter(color) : undefined}
      onPointerLeave={onHoverLeave}
    />
  );
});
