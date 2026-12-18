import { default as React } from 'react';
import { AccountCentralizedInfo, AccountInfoResult, DeployContractPackageResult, TransactorHashType } from '../../../types/types';
interface Cep18ActionRowProps {
    actionName: string | undefined;
    prefix?: string | null;
    senderPrefix?: string | null;
    amount?: string;
    contractPackage: DeployContractPackageResult;
    from_hash?: string;
    from_public_key?: string | null;
    from_type?: TransactorHashType;
    from_account_info?: AccountInfoResult | null;
    from_centralized_account_info?: AccountCentralizedInfo | null;
    to_hash?: string;
    to_public_key?: string | null;
    to_type?: TransactorHashType;
    to_account_info?: AccountInfoResult | null;
    to_centralized_account_info?: AccountCentralizedInfo | null;
}
export declare const Cep18ActionRow: ({ amount, contractPackage, from_public_key, from_hash, from_type, to_hash, to_type, to_public_key, actionName, prefix, senderPrefix, to_account_info, from_account_info, to_centralized_account_info, from_centralized_account_info, }: Cep18ActionRowProps) => React.JSX.Element;
export {};
//# sourceMappingURL=Cep18ActionRow.d.ts.map