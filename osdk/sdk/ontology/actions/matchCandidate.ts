import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace matchCandidate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    demandIndex: {
      displayName: 'DemandIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isArbitrageDetected: {
      displayName: 'IsArbitrageDetected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signalTimestamp: {
      displayName: 'SignalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    supplyCount: {
      displayName: 'SupplyCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates supply-demand signals to detect arbitrage opportunities and match candidate products for ranking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly demandIndex: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArbitrageDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly supplyCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates supply-demand signals to detect arbitrage opportunities and match candidate products for ranking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: matchCandidate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<matchCandidate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates supply-demand signals to detect arbitrage opportunities and match candidate products for ranking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} demandIndex
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArbitrageDetected]
 * @param {ActionParam.PrimitiveType<"timestamp">} signalTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} supplyCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface matchCandidate extends ActionDefinition<matchCandidate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'matchCandidate';
    description: 'Evaluates supply-demand signals to detect arbitrage opportunities and match candidate products for ranking.';
    displayName: 'Match Candidate';
    modifiedEntities: {
      SupplyDemandSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: matchCandidate.ParamsDefinition;
    rid: 'ri.action.match-candidate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'match-candidate';

    signatures: matchCandidate.Signatures;
  };
  apiName: 'matchCandidate';
  type: 'action';
  unsanitizedApiName: 'match-candidate';
  osdkMetadata: typeof $osdkMetadata;
}

export const matchCandidate: matchCandidate = {
  apiName: 'matchCandidate',
  type: 'action',
  unsanitizedApiName: 'match-candidate',
  osdkMetadata: $osdkMetadata,
};
