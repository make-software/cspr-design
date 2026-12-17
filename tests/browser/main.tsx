import React, { StrictMode, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import {
  ConfirmationWindow,
  Dropdown,
  ModalPosition,
  MultiSelectDropdown,
  PaginatedTable,
  themeConfig,
  Tooltip,
} from '../../dist/cspr-design.es.js';
function CompatibilityExamples() {
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <>
      <button onClick={() => setDialogOpen(true)}>Open dialog</button>
      <ConfirmationWindow
        isOpen={dialogOpen}
        position={ModalPosition.Center}
        title="Confirm transfer"
        confirmLabel="Confirm"
        onConfirm={() => setDialogOpen(false)}
        onDismiss={() => setDialogOpen(false)}
      />
      <MultiSelectDropdown
        placeholder="Select token"
        items={[{ label: 'Casper', value: 'cspr' }]}
      />
      <PaginatedTable
        loading
        data={null}
        pageCount={1}
        currentPage={1}
        renderDataHeaders={() => (
          <tr>
            <th>Amount</th>
            <th>Token</th>
          </tr>
        )}
        renderPaginatedData={() => []}
      />
    </>
  );
}
function App() {
  const ref = useRef<HTMLButtonElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  if (location.search === '?dropdown') {
    const items = [{ label: 'Casper', value: 'cspr' }];
    return (
      <ThemeProvider theme={themeConfig.light}>
        <Dropdown items={items} value={items[0]} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={themeConfig.light}>
      {location.search === '?compatibility' ? (
        <CompatibilityExamples />
      ) : (
        <div
          style={{ padding: 100, overflow: 'hidden', height: 40 }}
          data-testid="container"
        >
          <Tooltip
            ref={tipRef}
            tooltipContent="Wallet details"
            caption="Caption"
            additionalBlock={<span>Additional details</span>}
            limitWidth="300px"
            padding="12px"
          >
            <button
              ref={ref}
              onFocus={() => {
                document.body.dataset.focused = 'yes';
              }}
              onClick={() => {
                document.body.dataset.clicked = ref.current?.textContent || '';
                document.body.dataset.tooltipRef =
                  tipRef.current?.getAttribute('role') || '';
              }}
            >
              Wallet
            </button>
          </Tooltip>
          <button>Next</button>
          <Tooltip tooltipContent="Text details">
            <span>Text anchor</span>
          </Tooltip>
        <Tooltip tooltipContent="Near details" gutter={4}>
          <button>Near</button>
        </Tooltip>
      </div>
      )}
    </ThemeProvider>
  );
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
