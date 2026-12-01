import { default as React } from 'react';
export declare const PaginationDropdownContainer: import('styled-components').StyledComponent<"div", import('styled-components').DefaultTheme, {}, never>;
export declare const PaginationDropdownMenu: import('styled-components').StyledComponent<"ul", import('styled-components').DefaultTheme, {}, never>;
interface PaginationDropdownProps {
    value: number;
    items: number[];
    onChange: (perPage: number) => void;
}
export declare const PaginationDropdown: ({ value, items, onChange, }: PaginationDropdownProps) => React.JSX.Element;
export {};
//# sourceMappingURL=pagination-dropdown.d.ts.map