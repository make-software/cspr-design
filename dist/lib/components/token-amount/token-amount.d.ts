import { default as React } from 'react';
export interface TokenAmountProps {
    amount: string | null;
    decimals?: number;
    symbol?: string;
    precision?: number;
    shouldShortenAmount?: boolean;
}
export declare function TokenAmount({ amount, decimals, symbol, precision, shouldShortenAmount, }: TokenAmountProps): React.JSX.Element;
export default TokenAmount;
//# sourceMappingURL=token-amount.d.ts.map