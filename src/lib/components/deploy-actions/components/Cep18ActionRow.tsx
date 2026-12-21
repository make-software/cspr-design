import React from 'react';
import { PrecisionCase } from '../../../utils/currency';
import { useDeployActionDataContext } from '../services/deploy-action-context';
import {
  AccountCentralizedInfo,
  AccountInfoResult,
  DeployContractPackageResult,
  TransactorHashType,
} from '../../../types/types';
import FlexRow from '../../flex-row/flex-row';
import BodyText from '../../body-text/body-text';
import { ContractIdentifier } from '../../contract-identifier/contract-identifier';
import Cep18FormattedAmount from '../../cep18-formatted-amount/cep18-formatted-amount';
import TransactorInfo from '../../transactor-info/transactor-info';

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

export const Cep18ActionRow = ({
  amount,
  contractPackage,
  from_public_key,
  from_hash,
  from_type,
  to_hash,
  to_type,
  to_public_key,
  actionName,
  prefix,
  senderPrefix,
  to_account_info,
  from_account_info,
  to_centralized_account_info,
  from_centralized_account_info,
}: Cep18ActionRowProps) => {
  const { getAccountInfo, getContractPackageInfoByHash, csprLiveDomainPath } =
    useDeployActionDataContext();
  const fromAccountInfo = getAccountInfo(from_public_key || from_hash || '');
  const toAccountInfo = getAccountInfo(to_public_key || to_hash || '');

  return (
    <FlexRow align={'center'} itemsSpacing={8}>
      <BodyText monotype size={3} wordBreak noWrap variation={'black'}>
        {actionName}
      </BodyText>
      {prefix && (
        <BodyText size={3} noWrap variation={'darkGray'}>
          {prefix}
        </BodyText>
      )}
      {amount && (
        <BodyText size={3} monotype variation={'black'}>
          <Cep18FormattedAmount
            amount={amount}
            precisionCase={PrecisionCase.deployCost}
            contractPackage={contractPackage}
          />
        </BodyText>
      )}
      <FlexRow align={'center'} itemsSpacing={2}>
        <BodyText size={3} noWrap variation={'darkGray'}>
          (
        </BodyText>
        <ContractIdentifier
          hash={contractPackage?.contract_package_hash}
          avatarSize={'small'}
          hashFontSize={'sm'}
          contractPackage={contractPackage}
          path={`${csprLiveDomainPath}/contract-package/${contractPackage?.contract_package_hash}`}
          hideContractType
        />
        <BodyText size={3} noWrap variation={'darkGray'}>
          ) token(s)
        </BodyText>
      </FlexRow>

      {from_hash && (
        <>
          <BodyText size={3} noWrap variation={'darkGray'}>
            {senderPrefix}
          </BodyText>
          <TransactorInfo
            type={from_type}
            accountInfo={
              fromAccountInfo?.account_info ||
              fromAccountInfo?.centralized_account_info ||
              from_centralized_account_info ||
              from_account_info ||
              undefined
            }
            contractPackage={
              getContractPackageInfoByHash(from_hash) ?? undefined
            }
            csprName={fromAccountInfo?.cspr_name}
            publicKey={from_public_key}
            hashFontSize={'sm'}
            avatarSize="small"
            hash={from_hash}
            loading={false}
            csprLiveDomainPath={csprLiveDomainPath}
          />
        </>
      )}
      {to_hash && (
        <>
          <BodyText size={3} noWrap variation={'darkGray'}>
            to
          </BodyText>
          <TransactorInfo
            type={to_type}
            accountInfo={
              toAccountInfo?.account_info ||
              toAccountInfo?.centralized_account_info ||
              to_centralized_account_info ||
              to_account_info ||
              undefined
            }
            contractPackage={getContractPackageInfoByHash(to_hash) ?? undefined}
            csprName={toAccountInfo?.cspr_name}
            publicKey={to_public_key}
            hashFontSize={'sm'}
            avatarSize="small"
            hash={to_hash}
            loading={false}
            csprLiveDomainPath={csprLiveDomainPath}
          />
        </>
      )}
    </FlexRow>
  );
};
