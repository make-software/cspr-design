import { default as React } from 'react';
import { ButtonProps } from '../button/button';
interface PaginationButtonProps extends ButtonProps {
    children?: React.ReactNode;
}
export declare const PaginationButton: ({ children, ...restProps }: PaginationButtonProps) => React.JSX.Element;
export declare const PaginationArrowButton: ({ children, ...restProps }: PaginationButtonProps) => React.JSX.Element;
export {};
//# sourceMappingURL=pagination-button.d.ts.map