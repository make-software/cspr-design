import { default as React } from 'react';
export interface TokenProps {
    amount?: string | null;
    precision: number;
    decimals: number;
    ticker: string;
    hideCurrency?: boolean;
}
export declare function Token({ amount, precision, decimals, ticker, hideCurrency, }: TokenProps): React.JSX.Element;
export default Token;
//# sourceMappingURL=token.d.ts.map