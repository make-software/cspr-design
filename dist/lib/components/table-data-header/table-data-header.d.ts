import { default as React } from 'react';
import { BaseProps } from '../../types';
export interface TableDataHeaderProps extends BaseProps {
    align?: 'left' | 'right' | 'center';
    fitContent?: boolean;
    tooltipText?: React.ReactElement | string | undefined;
    icon?: React.ReactElement | undefined;
    fixedWidthRem?: number;
}
export declare function TableDataHeader({ children, tooltipText, icon, ...restProps }: TableDataHeaderProps): React.JSX.Element;
export default TableDataHeader;
//# sourceMappingURL=table-data-header.d.ts.map