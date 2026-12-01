import { default as React } from 'react';
import { BaseProps } from '../../types';
type StyledReactTooltipProps = {
    lineHeight?: 'xs' | 'sm';
    scale?: 'xs' | 'sm';
    paddingScale?: 1 | 2;
    padding?: string;
};
export interface TooltipProps extends BaseProps {
    tooltipContent?: React.ReactElement | string | null;
    caption?: string | null;
    additionalBlock?: React.ReactElement<any> & any;
    children?: React.ReactElement<any> & any;
    monotype?: boolean;
    limitWidth?: boolean | string;
    /** Distance between the anchor and the tooltip, in px. Defaults to 12. */
    gutter?: number;
}
export declare const Tooltip: React.ForwardRefExoticComponent<TooltipProps & StyledReactTooltipProps & React.RefAttributes<HTMLDivElement>>;
export default Tooltip;
//# sourceMappingURL=tooltip.d.ts.map