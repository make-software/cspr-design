import { default as React } from 'react';
import { PrecisionCase } from '../../utils/currency';
export interface CsprProps {
    motes?: string | null;
    precisionCase?: PrecisionCase;
    hideCsprCurrency?: boolean;
}
export declare function CSPR({ motes, precisionCase, hideCsprCurrency }: CsprProps): React.JSX.Element;
export default CSPR;
//# sourceMappingURL=cspr.d.ts.map