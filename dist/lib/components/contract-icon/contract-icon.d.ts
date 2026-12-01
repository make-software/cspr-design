import { default as React } from 'react';
import { AvatarProps } from '../avatar/avatar';
export interface ContractIconProps {
    src?: string | null;
    size?: AvatarProps['size'];
    loading?: boolean;
    contractTypeId: number | undefined | null;
}
export declare const ContractIcon: ({ src, size, loading, contractTypeId, }: ContractIconProps) => React.JSX.Element;
export default ContractIcon;
//# sourceMappingURL=contract-icon.d.ts.map