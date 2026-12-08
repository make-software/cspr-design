import { default as React } from 'react';
import { BaseProps } from '../../types';
export interface AccordionProps extends BaseProps {
    backgroundColor?: string;
    renderContent: (renderProps: RenderProps) => React.ReactNode | string;
    disableClickAway?: boolean;
    /** Initial state only; later changes are ignored. */
    isOpen?: boolean;
}
interface RenderProps {
    isOpen: boolean;
}
export declare function Accordion({ children, renderContent, disableClickAway, isOpen: initialIsOpen, ...props }: Omit<AccordionProps, 'children'> & {
    children: (renderProps: RenderProps) => React.ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export default Accordion;
//# sourceMappingURL=accordion.d.ts.map