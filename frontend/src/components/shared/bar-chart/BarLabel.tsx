import type { Ref } from 'react';

interface BarLabelProps {
  ref: Ref<SVGTextElement>;
  label: string | number;
  textColor: string;
}

export const BarLabel = ({ ref, label, textColor }: BarLabelProps) => {
  return (
    <text
      ref={ref}
      x={0}
      y={0}
      opacity={0}
      fill={textColor}
      textAnchor="middle"
      fontSize={'24px'}
      fontWeight={600}
    >
      {label}%
    </text>
  );
};
