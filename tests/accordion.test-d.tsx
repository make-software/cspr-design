import React from 'react';
import styled from 'styled-components';
import { describe, expectTypeOf, it } from 'vitest';
import Accordion, {
  AccordionComponentProps,
  AccordionProps,
  AccordionRenderProps,
} from '../src/lib/components/accordion/accordion';

describe('Accordion types', () => {
  it('types render-prop children contextually', () => {
    <Accordion renderContent={() => null}>
      {({ isOpen }) => {
        expectTypeOf(isOpen).toEqualTypeOf<boolean>();
        return null;
      }}
    </Accordion>;

    const Styled = styled(Accordion)({ marginBottom: 4 });
    <Styled renderContent={() => null}>
      {({ isOpen }) => {
        expectTypeOf(isOpen).toEqualTypeOf<boolean>();
        return null;
      }}
    </Styled>;
  });

  it('rejects non-function children', () => {
    // @ts-expect-error children must be a render function
    <Accordion renderContent={() => null}>Title</Accordion>;
  });

  it('exposes named props for wrappers', () => {
    expectTypeOf<AccordionRenderProps>().toEqualTypeOf<{ isOpen: boolean }>();

    const Forwarding = (props: AccordionComponentProps) => (
      <Accordion {...props} />
    );
    const Nav = ({ children }: Pick<AccordionComponentProps, 'children'>) => (
      <Accordion renderContent={() => null}>{(rp) => children(rp)}</Accordion>
    );
    <Forwarding renderContent={() => null}>
      {({ isOpen }) => String(isOpen)}
    </Forwarding>;
    <Nav>
      {({ isOpen }) => {
        expectTypeOf(isOpen).toEqualTypeOf<boolean>();
        return null;
      }}
    </Nav>;
  });

  it('keeps AccordionProps-based wrappers compiling', () => {
    const Titled = ({
      children,
      ...props
    }: React.PropsWithChildren<AccordionProps>) => (
      <Accordion {...props}>{() => <b>{children}</b>}</Accordion>
    );
    <Titled renderContent={() => null}>Title</Titled>;

    const Picked = ({ children }: Pick<AccordionProps, 'children'>) => (
      <Accordion renderContent={() => null}>{children}</Accordion>
    );
    <Picked>{() => null}</Picked>;
  });
});
