import React, { useState } from 'react';
import styled from 'styled-components';
import { BaseProps } from '../../types';
import FlexColumn from '../flex-column/flex-column';
import { useClickAway } from '../../hooks/use-click-away';

export interface AccordionProps extends BaseProps {
  backgroundColor?: string;
  renderContent: (
    renderProps: AccordionRenderProps,
  ) => React.ReactNode | string;
  disableClickAway?: boolean;
  /** Initial state only; later changes are ignored. */
  isOpen?: boolean;
}

export interface AccordionRenderProps {
  isOpen: boolean;
}

// Omit, because BaseProps.children is `any` and would swallow the render-prop type.
export type AccordionComponentProps = Omit<AccordionProps, 'children'> & {
  children: (renderProps: AccordionRenderProps) => React.ReactNode;
};

const AccordionContainer = styled(FlexColumn)<{
  isOpen: boolean;
  backgroundColor?: string;
}>(({ isOpen, backgroundColor = 'transparent' }) => ({
  background: isOpen ? backgroundColor : 'transparent',
  width: '100%',
}));

const StyledContainer = styled.div(() => ({
  cursor: 'pointer',
}));

export function Accordion({
  children,
  renderContent,
  disableClickAway,
  isOpen: initialIsOpen = false,
  ...props
}: AccordionComponentProps) {
  const [isOpen, setIsOpen] = useState(initialIsOpen);

  const { ref } = useClickAway({
    callback: () => {
      !disableClickAway && setIsOpen(false);
    },
  });

  const renderProps: AccordionRenderProps = { isOpen };

  return (
    <AccordionContainer isOpen={isOpen} {...props}>
      <StyledContainer
        ref={ref}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        role="button"
        aria-expanded={isOpen}
        tabIndex={0}
        onKeyDown={(ev) => {
          if (ev.target !== ev.currentTarget) return;
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
      >
        {children(renderProps)}
      </StyledContainer>
      {isOpen && renderContent(renderProps)}
    </AccordionContainer>
  );
}

export default Accordion;
