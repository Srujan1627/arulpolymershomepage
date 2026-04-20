import * as React from 'react';

type LordIconTrigger = 'hover' | 'click' | 'loop' | 'loop-on-hover' | 'morph' | 'morph-two-way';

interface LordIconProps {
  src?: string;
  trigger?: LordIconTrigger;
  colors?: string;
  delay?: string | number;
  stroke?: string | number;
  style?: React.CSSProperties;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'lord-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & LordIconProps, HTMLElement>;
    }
  }
}
