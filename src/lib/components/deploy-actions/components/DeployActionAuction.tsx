import React from 'react';
import { AuctionManagerEntryPoint } from 'casper-js-sdk';
import { deriveAccountInfo } from '../../../utils/account.tsx';
import { getDeployAmount } from '../../../utils/deploy-args';
import { useMatchMedia } from '../../../utils/match-media';
import CsprAmountWithFiat from '../../cspr-amount-with-fiat/cspr-amount-with-fiat';
import { useDeployActionDataContext } from '../services/deploy-action-context';
import { AuctionContractIcon } from '../../../icons-index';
import FlexRow from '../../flex-row/flex-row';
import Avatar from '../../avatar/avatar';
import BodyText from '../../body-text/body-text';
import Link from '../../link/link';
import { Deploy } from '../../../types/types';
import { AvatarProps } from '../../avatar/avatar';
import Address from '../../address/address';

const auctionActionNameMap = {
  [AuctionManagerEntryPoint.addBid]: 'Add',
  [AuctionManagerEntryPoint.withdrawBid]: 'Withdraw',
  [AuctionManagerEntryPoint.activateBid]: 'Activate',
  [AuctionManagerEntryPoint.delegate]: 'Delegate',
  [AuctionManagerEntryPoint.undelegate]: 'Undelegate',
  [AuctionManagerEntryPoint.redelegate]: 'Redelegate',
};

const AuctionContractIdentifier = ({
  identifier,
  contract_package_hash,
}: {
  identifier: string;
  contract_package_hash: string | undefined;
}) => {
  const { csprLiveDomainPath } = useDeployActionDataContext();
  return (
    <FlexRow align="center" itemsSpacing={8}>
      <Avatar
        path={AuctionContractIcon}
        size={'small'}
        alt={'Auction contract logo'}
      />
      <BodyText size={3} variation="blue" monotype>
        <Link
          href={`${csprLiveDomainPath}/contract-package/${contract_package_hash}`}
          aria-description={'Link to contract package details'}
          color={'primaryBlue'}
        >
          {identifier}
        </Link>
      </BodyText>
    </FlexRow>
  );
};

interface ValidatorAccountInfoProps {
  publicKey: string | null;
  prefix: string;
  avatarSize?: AvatarProps['size'];
}

const ValidatorAccountInfo = ({
  publicKey,
  prefix,
  avatarSize,
}: ValidatorAccountInfoProps) => {
  const { getAccountInfo, csprLiveDomainPath } = useDeployActionDataContext();
  const accountAvatarSize: AvatarProps['size'] =
    avatarSize == undefined
      ? useMatchMedia(['small', 'default'], [])
      : avatarSize;
  const accountInfo = publicKey ? getAccountInfo(publicKey) : undefined;
  const validatorAccountInfo = deriveAccountInfo(
    accountInfo?.account_info || accountInfo?.centralized_account_info,
  );
  const validatorName = validatorAccountInfo?.name;

  return publicKey ? (
    <>
      <BodyText size={3} variation="darkGray">
        {prefix}
      </BodyText>
      <Address
        logo={validatorAccountInfo?.logo}
        name={validatorName}
        hash={publicKey}
        loading={!publicKey}
        navigateToPath={`${csprLiveDomainPath}/account/${publicKey}`}
        avatarSize={accountAvatarSize}
        hashFontSize={'sm'}
        minifiedCopyNotification
      />
    </>
  ) : null;
};

const DefaultAuctionAction = ({ deploy }: { deploy: Deploy }) => (
  <FlexRow align={'center'} itemsSpacing={8}>
    <BodyText size={3} monotype variation={'black'}>
      {deploy.entryPoint?.name}
    </BodyText>
    <BodyText size={3} variation="darkGray">
      with
    </BodyText>
    <AuctionContractIdentifier
      identifier={'Auction System Contract'}
      contract_package_hash={deploy.contractPackage?.contract_package_hash}
    />
  </FlexRow>
);

const ManageAuctionBidAction = ({ deploy }: { deploy: Deploy }) => {
  const { args, timeTransactionCurrencyRate, contractPackage, entryPoint } =
    deploy;
  const amount = getDeployAmount(args.amount);

  return (
    <FlexRow align={'center'} itemsSpacing={8}>
      <BodyText size={3} monotype variation={'black'}>
        {auctionActionNameMap[entryPoint?.name || '']}
      </BodyText>
      <AuctionContractIdentifier
        identifier={'Auction'}
        contract_package_hash={contractPackage?.contract_package_hash}
      />
      <BodyText size={3} variation="black" monotype>
        bid
      </BodyText>
      {amount && (
        <>
          <BodyText size={3} variation="darkGray">
            of
          </BodyText>
          <CsprAmountWithFiat
            amount={amount}
            rate={timeTransactionCurrencyRate}
          />
        </>
      )}
    </FlexRow>
  );
};

const DelegationAuctionAction = ({ deploy }: { deploy: Deploy }) => {
  const { timeTransactionCurrencyRate, entryPoint, args } = deploy;

  const amount = getDeployAmount(args.amount);
  const initialValidatorPrefix =
    entryPoint?.name === AuctionManagerEntryPoint.delegate ? 'to' : 'from';

  return (
    <FlexRow align={'center'} gap={8}>
      <BodyText size={3} monotype variation={'black'}>
        {auctionActionNameMap[entryPoint?.name || '']}
      </BodyText>
      {amount && (
        <CsprAmountWithFiat
          amount={amount}
          rate={timeTransactionCurrencyRate}
        />
      )}
      <ValidatorAccountInfo
        publicKey={args.validator?.parsed as string}
        prefix={initialValidatorPrefix}
        avatarSize={'small'}
      />
      <ValidatorAccountInfo
        publicKey={args.new_validator?.parsed as string}
        prefix={'to'}
        avatarSize={'small'}
      />
    </FlexRow>
  );
};

const DeployActionAuction = ({ deploy }: { deploy: Deploy }) => {
  const { entryPoint } = deploy;

  const entryPointName = entryPoint?.name || '';

  const isManageAuctionBidAction =
    entryPointName === AuctionManagerEntryPoint.activateBid ||
    entryPointName === AuctionManagerEntryPoint.withdrawBid ||
    entryPointName === AuctionManagerEntryPoint.addBid;

  const isDelegationAction =
    entryPointName === AuctionManagerEntryPoint.delegate ||
    entryPointName === AuctionManagerEntryPoint.undelegate ||
    entryPointName === AuctionManagerEntryPoint.redelegate;

  if (isDelegationAction) {
    return <DelegationAuctionAction deploy={deploy} />;
  }

  if (isManageAuctionBidAction) {
    return <ManageAuctionBidAction deploy={deploy} />;
  }

  return <DefaultAuctionAction deploy={deploy} />;
};

export default DeployActionAuction;
