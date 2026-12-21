import * as React from 'react';
export interface MenuProps {
    opened?: boolean;
    onClose?: () => void;
    multiColumn?: boolean;
    padding?: string;
    className?: string;
}
export declare const DropdownMenu: ({ children, multiColumn, padding, ...rest }: React.PropsWithChildren<MenuProps>) => React.JSX.Element;
//# sourceMappingURL=dropdown-menu.d.ts.map