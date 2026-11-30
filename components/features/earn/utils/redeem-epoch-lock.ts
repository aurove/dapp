/**
 * Mezo blocks withdrawManaged / redeem when the veNFT was deposited or voted in
 * the current epoch (`AlreadyVotedOrDeposited`). Same rule as vote-model.
 */
export function isRedeemBlockedThisEpoch(lastVoted: bigint, epochStart: bigint): boolean {
  return lastVoted >= epochStart;
}
