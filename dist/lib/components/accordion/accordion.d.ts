import { default as React } from 'react';
import { BaseProps } from '../../types';
export interface AccordionProps extends BaseProps {
    backgroundColor?: string;
    renderContent: (renderProps: AccordionRenderProps) => React.ReactNode | string;
    disableClickAway?: boolean;
    /** Initial state only; later changes are ignored. */
    isOpen?: boolean;
}
export interface AccordionRenderProps {
    isOpen: boolean;
}
export type AccordionComponentProps = Omit<AccordionProps, 'children'> & {
    children: (renderProps: AccordionRenderProps) => React.ReactNode;
};
export declare function Accordion({ children, renderContent, disableClickAway, isOpen: initialIsOpen, ...props }: AccordionComponentProps): import("react/jsx-runtime").JSX.Element;
export default Accordion;
//# sourceMappingURL=accordion.d.ts.map